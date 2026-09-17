import { CommonModule } from "@angular/common";
import { Component, ElementRef, signal, computed, ViewChild } from "@angular/core";

interface Track {
  title: string;
  artist: string;
  url: string;
}

@Component({
    selector: 'app-audio-player',
    templateUrl: './audio-player.html',
    styleUrls: ['./audio-player.scss'],
    standalone: true,
    imports: [CommonModule]
})
export class AudioPlayerComponent {
  @ViewChild('audioPlayer') audioPlayer!: ElementRef<HTMLAudioElement>;

  tracks: Track[] = [
    { title: 'In The Sun', artist: 'Chris Barnes', url: 'in-the-sun-mastered.wav' },
    { title: 'Cold Woman Blues', artist: 'Chris Barnes', url: 'cold-woman-blues-mastered2.wav' }
  ];

  currentTrackIndex = signal(0);
  isPlaying = signal(false);
  progress = signal(0);
  currentTime = signal('0:00');
  duration = signal('0:00');
  volume = signal(80);

  currentTrack = computed(() => this.tracks[this.currentTrackIndex()]);

  togglePlay() {
    const player = this.audioPlayer.nativeElement;
    if (this.isPlaying()) {
      player.pause();
      this.isPlaying.set(false);
    } else {
      player.play();
      this.isPlaying.set(true);
    }
  }

  updateTime() {
    const player = this.audioPlayer.nativeElement;
    const current = player.currentTime;
    const total = player.duration || 0;

    this.progress.set((current / total) * 100);
    this.currentTime.set(this.formatTime(current));
    this.duration.set(this.formatTime(total));
  }

  seek(event: Event) {
    const input = event.target as HTMLInputElement;
    const player = this.audioPlayer.nativeElement;
    const pos = Number(input.value);
    player.currentTime = (pos / 100) * player.duration;
  }

  setVolume(event: Event) {
    const input = event.target as HTMLInputElement;
    const value = Number(input.value);
    this.volume.set(value);
    this.audioPlayer.nativeElement.volume = value / 100;
  }

  // Explicitly select and execute tracking selection via playlist view
  selectTrack(index: number) {
    this.changeTrack(index);
  }

  nextTrack() {
    if (this.currentTrackIndex() < this.tracks.length - 1) {
      this.changeTrack(this.currentTrackIndex() + 1);
    }
  }

  previousTrack() {
    if (this.currentTrackIndex() > 0) {
      this.changeTrack(this.currentTrackIndex() - 1);
    }
  }

  private changeTrack(index: number) {
    this.currentTrackIndex.set(index);
    this.progress.set(0);
    this.currentTime.set('0:00');

    setTimeout(() => {
      const player = this.audioPlayer.nativeElement;
      player.load();
      player.volume = this.volume() / 100;

      // Auto-start playback on direct track click selector changes
      player.play().catch(err => console.log("Playback interrupted:", err));
      this.isPlaying.set(true);
    });
  }

  // Removed auto-play progression behavior completely
  onEnded() {
    this.isPlaying.set(false);
    this.progress.set(0);
    this.currentTime.set('0:00');
  }

  private formatTime(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  }
}
