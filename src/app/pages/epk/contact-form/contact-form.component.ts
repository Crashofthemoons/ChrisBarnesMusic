import { CommonModule } from "@angular/common";
import { Component, inject } from "@angular/core";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { WPService } from "../../../services/wp-service";
import { environment } from "../../../environments/environment";



@Component({
  selector: 'app-contact-form',
  templateUrl: './contact-form.html',
  styleUrls: ['./contact-form.scss'],
  providers: [],
  imports: [CommonModule, ReactiveFormsModule]
})
export class ContactFormComponent {
  contactForm: FormGroup;
  isSubmitted = false;
  private wpService = inject(WPService);
  private unitTag = `wpcf7-f${environment.WP_FORM_ID}-p0-o1`;

  constructor(private fb: FormBuilder,
  ) {
    // Initialize form controls with built-in validation rules
    this.contactForm = this.fb.group({
      subject: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }


  // Easy-access getter for template validation checks
  get f() {
    return this.contactForm.controls;
  }

  onSubmit(): void {
    this.isSubmitted = true;

    if (this.contactForm.invalid) {
      return;
    }
    const payload = new FormData();
    payload.append('_wpcf7', environment.WP_FORM_ID);
    payload.append('_wpcf7_version', '5.9');       // Match your active CF7 version
    payload.append('_wpcf7_locale', 'en_US');      // Use your site's default language
    payload.append('_wpcf7_unit_tag', this.unitTag);    // <-- THIS FIXES THE 400 ERROR
    payload.append('_wpcf7_container_post', '0');

    Object.keys(this.contactForm.value).forEach(key => {
      payload.append(key, this.contactForm.value[key]);
    });
    // Process and send data payload to an API backend
    // http://localhost:8888/ChrisBarnesOfficial/wp-admin/admin.php?page=wpcf7&post=24
    console.log('Form Submitted Successfully!', this.contactForm.value);
    this.wpService.postMessage(payload).subscribe(message => console.log(message, 'response'));;

    // Optional: Reset form state after execution
    this.contactForm.reset();
    this.isSubmitted = false;
  }
}