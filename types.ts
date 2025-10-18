
export interface TextPart {
  type: 'text';
  text: string;
}

export interface ImagePart {
  type: 'image';
  mimeType: string;
  data: string;
}

export interface DisplayImagePart {
  type: 'display-image';
  src: string;
}

export type MessagePart = TextPart | DisplayImagePart;

export interface ChatMessage {
  role: 'user' | 'model';
  parts: MessagePart[];
  timestamp: number;
}
