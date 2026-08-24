export interface WpEvent {
  id?: number;
  title: {
    rendered: string;
  };
  acf?: {
    eventdate?: string;
    eventphoto?: string;
    eventlocation?: string;
    eventaddress?: string;
    eventdescription?: string;
    locationurl?: string;
    addressurl?: string;
  };
}
