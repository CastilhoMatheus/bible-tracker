export type Progress = Record<string, boolean>;

export interface NotificationPreferences {
  enabled: boolean;
  hour: number;
  minute: number;
}
