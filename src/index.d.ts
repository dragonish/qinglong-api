// required for declare global to work
export {};

export interface EnvItem {
  /** Environment ID */
  id: number;
  /** Environment name */
  name: string;
  /** Environment value */
  value: string;
  /** Remarks */
  remarks: string;
  /** Status */
  status: number;
  /** Position */
  potition: number;
}

export interface CronItem {
  /** Task ID */
  id: number;
  /** Task name */
  name: string;
  /** Command to execute */
  command: string;
  /** Cron schedule expression */
  schedule: string;
  /** Task status (0=idle, 1=running, 2=queued) */
  status: number;
  /** 0=enabled, 1=disabled */
  isDisabled: number;
  /** Array of labels */
  labels: string[];
  /** Script to run before task */
  task_before: string;
  /** Script to run after task */
  task_after: string;
}

export interface Response {
  /** Response code */
  code: number;
  /** Response message */
  message: string;
}

export interface EnvResponse extends Response {
  /** Environment */
  data: EnvItem;
}

export interface EnvsResponse extends Response {
  /** Environment list */
  data: EnvItem[];
}

/** Gotify notification */
export interface NotifyNotificationMode {
  /** Notification method type */
  type: 'gotify';
  /** Gotify notification (effective when type=gotify): Gotify service address (e.g., http://localhost:8080) */
  gotifyUrl: string;
  /** Gotify notification (effective when type=gotify): Gotify application token (required) */
  gotifyToken: string;
  /** Gotify notification (effective when type=gotify): Message priority (0-10, default 5) */
  gotifyPriority?: number;
}

/** Go-CQHttp QQ bot */
export interface GoCqHttpBotNotificationMode {
  /** Notification method type */
  type: 'goCqHttpBot';
  /** Go-CQHttp QQ bot (effective when type=goCqHttpBot): Go-CQHttp service address (e.g., http://localhost:5700) */
  goCqHttpBotUrl: string;
  /** Go-CQHttp QQ bot (effective when type=goCqHttpBot): Access token (configured access_token) */
  goCqHttpBotToken: string;
  /** Go-CQHttp QQ bot (effective when type=goCqHttpBot): Target QQ number (group number or friend QQ) */
  goCqHttpBotQq: string;
}

/** ServerChan */
export interface ServerChanNotificationMode {
  /** Notification method type */
  type: 'serverChan';
  /** ServerChan (effective when type=serverChan): ServerChan key (string starting with SC) */
  serverChanKey: string;
}

/** PushDeer */
export interface PushDeerNotificationMode {
  /** Notification method type */
  type: 'pushDeer';
  /** PushDeer (effective when type=pushDeer): PushDeer key (string starting with pd) */
  pushDeerKey: string;
  /** PushDeer (effective when type=pushDeer): Self-hosted PushDeer service address (default: https://api2.pushdeer.com) */
  pushDeerUrl?: string;
}

/** Bark */
export interface BarkNotificationMode {
  /** Notification method type */
  type: 'bark';
  /** Bark (effective when type=bark): Bark device identifier (e.g., abc123) */
  barkPush: string;
  /** Bark (effective when type=bark): Message icon URL (optional, system default icon by default) */
  barkIcon?: string;
  /** Bark (effective when type=bark): Notification sound (e.g., alert, optional) */
  barkSound?: string;
  /** Bark (effective when type=bark): Message group (optional) */
  barkGroup?: string;
  /** Bark (effective when type=bark): Message level (active/timeSensitive/passive) */
  barkLevel: string;
  /** Bark (effective when type=bark): Self-hosted Bark service address (default: https://api.day.app) */
  barkUrl?: string;
  /** Bark (effective when type=bark): Whether to archive (true/false, default false) */
  barkArchive?: string;
}

/** Generic chat notification */
export interface ChatNotificationMode {
  /** Notification method type */
  type: 'chat';
}

/** Telegram bot */
export interface TelegramBotNotificationMode {
  /** Notification method type */
  type: 'telegramBot';
  /** Telegram bot (effective when type=telegramBot): Telegram bot token (format: botXXX:XXX) */
  telegramBotToken: string;
  /** Telegram bot (effective when type=telegramBot): Target user ID (numeric format) */
  telegramBotUserId: string;
  /** Telegram bot (effective when type=telegramBot): Proxy host (if needed) */
  telegramBotProxyHost?: string;
  /** Telegram bot (effective when type=telegramBot): Proxy port (if needed) */
  telegramBotProxyPort?: string;
  /** Telegram bot (effective when type=telegramBot): Proxy authentication info (user:pass) */
  telegramBotProxyAuth?: string;
  /** Telegram bot (effective when type=telegramBot): Custom API address (default: api.telegram.org) */
  telegramBotApiHost?: string;
}

/** DingTalk bot */
export interface DingtalkBotNotificationMode {
  /** Notification method type */
  type: 'dingtalkBot';
  /** DingTalk bot (effective when type=dingtalkBot): DingTalk bot token (access_token in webhook) */
  dingtalkBotToken: string;
  /** DingTalk bot (effective when type=dingtalkBot): Signing secret (required when signing is enabled) */
  dingtalkBotSecret?: string;
}

/** WeCom bot */
export interface WeWorkBotNotificationMode {
  /** Notification method type */
  type: 'weWorkBot';
  /** WeCom bot (effective when type=weWorkBot): WeCom bot webhook key (key=XXX) */
  weWorkBotKey: string;
  /** WeCom bot (effective when type=weWorkBot): WeCom server address (default: https://qyapi.weixin.qq.com) */
  weWorkOrigin?: string;
}

/** WeCom app */
export interface WeWorkAppNotificationMode {
  /** Notification method type */
  type: 'weWorkApp';
  /** WeCom app (effective when type=weWorkApp): WeCom app credential (e.g., combination of corpid+corpsecret) */
  weWorkAppKey: string;
}

/** Aibotk notification */
export interface AibotkNotificationMode {
  /** Notification method type */
  type: 'aibotk';
  /** Aibotk (effective when type=aibotk): Aibotk key */
  aibotkKey: string;
  /** Aibotk (effective when type=aibotk): Bot type (e.g., wechat) */
  aibotkType: string;
  /** Aibotk (effective when type=aibotk): Bot name */
  aibotkName: string;
}

/** iGot push */
export interface IGotNotificationMode {
  /** Notification method type */
  type: 'iGot';
  /** iGot (effective when type=iGot): iGot push key (format: igot-XXX) */
  iGotPushKey: string;
}

/** PushPlus push */
export interface PushPlusNotificationMode {
  /** Notification method type */
  type: 'pushPlus';
  /** PushPlus (effective when type=pushPlus): PushPlus token (required) */
  pushPlusToken: string;
  /** PushPlus (effective when type=pushPlus): Target user ID (current user by default) */
  pushPlusUser?: string;
  /** PushPlus (effective when type=pushPlus): Message template (e.g., html/json) */
  pushPlusTemplate: string;
  /** PushPlus (effective when type=pushPlus): Push channel (e.g., wechat/email) */
  pushplusChannel: string;
  /** PushPlus (effective when type=pushPlus): Custom webhook address */
  pushplusWebhook: string;
  /** PushPlus (effective when type=pushPlus): Callback address */
  pushplusCallbackUrl: string;
  /** PushPlus (effective when type=pushPlus): Target users (comma-separated for multiple) */
  pushplusTo: string;
}

/** WePlus bot */
export interface WePlusBotNotificationMode {
  /** Notification method type */
  type: 'wePlusBot';
  /** WePlus bot (effective when type=wePlusBot): WePlus bot token */
  wePlusBotToken: string;
  /** WePlus bot (effective when type=wePlusBot): Receiver ID */
  wePlusBotReceiver: string;
  /** WePlus bot (effective when type=wePlusBot): API version (e.g., v1) */
  wePlusBotVersion: string;
}

/** Email notification */
export interface EmailNotificationMode {
  /** Notification method type */
  type: 'email';
  /** Email notification (effective when type=email): Email service (e.g., QQ/163/Gmail) */
  emailService: string;
  /** Email notification (effective when type=email): Sender email (e.g., user@example.com) */
  emailUser: string;
  /** Email notification (effective when type=email): Email authorization code (not login password) */
  emailPass: string;
  /** Email notification (effective when type=email): Recipient email (comma-separated for multiple) */
  emailTo: string;
}

/** PushMe push */
export interface PushMeNotificationMode {
  /** Notification method type */
  type: 'pushMe';
  /** PushMe (effective when type=pushMe): PushMe key */
  pushMeKey: string;
  /** PushMe (effective when type=pushMe): Self-hosted PushMe service address */
  pushMeUrl: string;
}

/** Feishu notification */
export interface FeishuNotificationMode {
  /** Notification method type */
  type: 'feishu';
  /** Feishu (effective when type=feishu): Feishu bot webhook key (needs to be configured in Feishu backend) */
  larkKey: string;
}

/** Webhook notification */
export interface WebhookNotificationMode {
  /** Notification method type */
  type: 'webhook';
  /** Webhook (effective when type=webhook): Request headers (JSON format string) */
  webhookHeaders: string;
  /** Webhook (effective when type=webhook): Request body content (supports template variables) */
  webhookBody: string;
  /** Webhook (effective when type=webhook): Webhook address (required) */
  webhookUrl: string;
  /** Webhook (effective when type=webhook): Request method (GET/POST/PUT, etc., default POST) */
  webhookMethod?: string;
  /** Webhook (effective when type=webhook): Content type (e.g., application/json) */
  webhookContentType: string;
}

/** Chronocat notification */
export interface ChronocatNotificationMode {
  /** Notification method type */
  type: 'chronocat';
  /** Chronocat (effective when type=Chronocat): Chronocat service address (e.g., http://localhost:10086) */
  chronocatURL: string;
  /** Chronocat (effective when type=Chronocat): Target QQ number */
  chronocatQQ: string;
  /** Chronocat (effective when type=Chronocat): Access token */
  chronocatToken: string;
}

/** Ntfy notification */
export interface NtfyNotificationMode {
  /** Notification method type */
  type: 'ntfy';
  /** Ntfy (effective when type=ntfy): Ntfy service address (default: https://ntfy.sh) */
  ntfyUrl?: string;
  /** Ntfy (effective when type=ntfy): Topic name (required) */
  ntfyTopic: string;
  /** Ntfy (effective when type=ntfy): Priority (low/default/high/urgent) */
  ntfyPriority: string;
  /** Ntfy (effective when type=ntfy): Authentication token (if needed) */
  ntfyToken?: string;
  /** Ntfy (effective when type=ntfy): Username (if needed) */
  ntfyUsername?: string;
  /** Ntfy (effective when type=ntfy): Password (if needed) */
  ntfyPassword?: string;
  /** Ntfy (effective when type=ntfy): Action buttons (JSON format) */
  ntfyActions: string;
}

/** WeChat push bot */
export interface WxPusherBotNotificationMode {
  /** Notification method type */
  type: 'wxPusherBot';
  /** WeChat push bot (effective when type=wxPusherBot): WeChat push app token (required) */
  wxPusherBotAppToken: string;
  /** WeChat push bot (effective when type=wxPusherBot): Topic IDs (comma-separated for multiple) */
  wxPusherBotTopicIds: string;
  /** WeChat push bot (effective when type=wxPusherBot): User UIDs (comma-separated for multiple) */
  wxPusherBotUids: string;
}

/** Notification method type enum values */
export type NotificationInfo =
  | NotifyNotificationMode
  | GoCqHttpBotNotificationMode
  | ServerChanNotificationMode
  | PushDeerNotificationMode
  | BarkNotificationMode
  | ChatNotificationMode
  | TelegramBotNotificationMode
  | DingtalkBotNotificationMode
  | WeWorkBotNotificationMode
  | WeWorkAppNotificationMode
  | AibotkNotificationMode
  | IGotNotificationMode
  | PushPlusNotificationMode
  | WePlusBotNotificationMode
  | EmailNotificationMode
  | PushMeNotificationMode
  | FeishuNotificationMode
  | WebhookNotificationMode
  | ChronocatNotificationMode
  | NtfyNotificationMode
  | WxPusherBotNotificationMode;

export interface GetEnvsRequest {
  /** Search keyword */
  searchValue: string;
}

export interface CreateEnvRequest {
  /** Array of environments to create */
  envs: Partial<EnvItem>[];
}

export interface UpdateEnvRequest {
  /** Environment to update */
  env: Partial<EnvItem>;
}

export interface DeleteEnvsRequest {
  /** Array of environment IDs to delete */
  ids: number[];
}

export interface MoveEnvRequest {
  /** Environment ID */
  id: number;
  /** Original position */
  fromIndex: number;
  /** Target position */
  toIndex: number;
}

export interface DisableEnvsRequest {
  /** Array of environment IDs to disable */
  ids: number[];
}

export interface EnableEnvsRequest {
  /** Array of environment IDs to enable */
  ids: number[];
}

export interface UpdateEnvNamesRequest {
  /** Array of environment IDs */
  ids: number[];
  /** New name to set */
  name: string;
}

export interface GetEnvByIdRequest {
  /** Environment ID */
  id: number;
}

export interface SystemNotifyRequest {
  /** Notification title */
  title: string;
  /** Notification content */
  content: string;
  /** Optional notification configuration (uses system default if not provided) */
  notificationInfo?: NotificationInfo;
}

export interface GetCronsRequest {
  /** String to search for in task names, commands, schedules, or labels */
  searchValue?: string;
}

export interface GetCronsResponse extends Response {
  /** Array of cron items with properties */
  data: CronItem[];
}

export interface GetCronRequest {
  /** The task ID */
  id: number;
}

export interface GetCronResponse extends Response {
  /** Cron item with full details */
  data: CronItem;
}

export interface TasksRequest {
  /** Array of task IDs to enable */
  ids: number[];
}

/** Retrieves a list of environments */
export type GetEnvs = (request: GetEnvsRequest) => Promise<EnvsResponse>;

/** Creates new environments */
export type CreateEnv = (request: CreateEnvRequest) => Promise<EnvsResponse>;

/** Updates an existing environment */
export type UpdateEnv = (request: UpdateEnvRequest) => Promise<EnvResponse>;

/** Deletes specified environments */
export type DeleteEnv = (request: DeleteEnvsRequest) => Promise<Response>;

/** Moves an environment to a different position */
export type MoveEnv = (request: MoveEnvRequest) => Promise<EnvResponse>;

/** Disables specified environments */
export type DisableEnvs = (request: DisableEnvsRequest) => Promise<Response>;

/** Enables specified environments */
export type EnableEnvs = (request: EnableEnvsRequest) => Promise<Response>;

/** Updates names for specified environments */
export type UpdateEnvNames = (request: UpdateEnvNamesRequest) => Promise<Response>;

/** Retrieves an environment by its ID */
export type GetEnvById = (request: GetEnvByIdRequest) => Promise<EnvResponse>;

/** Sends system notifications */
export type SystemNotify = (request: SystemNotifyRequest) => Promise<Response>;

/**
 * Query Cron Tasks
 * @since qinglong v2.20.0
 */
export type GetCrons = (request?: GetCronsRequest) => Promise<GetCronsResponse>;

/**
 * Get Cron Task by ID
 * @since qinglong v2.20.0
 */
export type GetCronById = (request: GetCronRequest) => Promise<GetCronResponse>;

/**
 * Enable Cron Tasks
 * @since qinglong v2.20.0
 */
export type EnableCrons = (request: TasksRequest) => Promise<Response>;

/**
 * Disable Cron Tasks
 * @since qinglong v2.20.0
 */
export type DisableCrons = (request: TasksRequest) => Promise<Response>;

/**
 * Manually Execute Cron Tasks
 * @since qinglong v2.20.0
 */
export type RunCrons = (request: TasksRequest) => Promise<Response>;

declare global {
  /** built-in APIs entry point */
  class QLAPI {
    /** Retrieves a list of environments */
    static getEnvs: GetEnvs;
    /** Creates new environments */
    static createEnv: CreateEnv;
    /** Updates an existing environment */
    static updateEnv: UpdateEnv;
    /** Deletes specified environments */
    static deleteEnv: DeleteEnv;
    /** Moves an environment to a different position */
    static moveEnv: MoveEnv;
    /** Disables specified environments */
    static disableEnvs: DisableEnvs;
    /** Enables specified environments */
    static enableEnvs: EnableEnvs;
    /** Updates names for specified environments */
    static updateEnvNames: UpdateEnvNames;
    /** Retrieves an environment by its ID */
    static getEnvById: GetEnvById;
    /** Sends system notifications */
    static systemNotify: SystemNotify;
    /**
     * List/search cron tasks
     * @since qinglong v2.20.0
     */
    static getCrons: GetCrons;
    /**
     * Get Cron Task by ID
     * @since qinglong v2.20.0
     */
    static getCronById: GetCronById;
    /**
     * Enable Cron Tasks
     * @since qinglong v2.20.0
     */
    static enableCrons: EnableCrons;
    /**
     * Disable Cron Tasks
     * @since qinglong v2.20.0
     */
    static disableCrons: DisableCrons;
    /**
     * Manually Execute Cron Tasks
     * @since qinglong v2.20.0
     */
    static runCrons: RunCrons;
  }
}
