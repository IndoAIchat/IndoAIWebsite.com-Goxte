import {
  MessageSquare,
  Code2,
  ImagePlus,
  Globe,
  Eye,
  Mic,
  Brain,
  History,
  FolderEdit,
  Share2,
  LogIn,
  CreditCard,
  Gift,
  ShieldCheck,
  Clock,
  type LucideIcon,
} from 'lucide-react';

export type FeatureStatus = 'available' | 'coming-soon';

export interface Feature {
  slug: string;
  title: string;
  shortTitle: string;
  icon: LucideIcon;
  status: FeatureStatus;
  /** One-line summary used on cards. */
  summary: string;
  /** Longer description for the feature detail page. */
  description: string;
  /** Concrete bullet points — only genuinely implemented behaviour. */
  bullets: string[];
  /** How a visitor actually uses the feature. */
  howItWorks: string[];
}

export const FEATURES: Feature[] = [
  {
    slug: 'ai-chat-assistant',
    title: 'AI Chat Assistant',
    shortTitle: 'AI Chat',
    icon: MessageSquare,
    status: 'available',
    summary:
      'Ask anything in plain language and get clear, conversational answers in real time.',
    description:
      'The chat assistant is the core of GoxNepAI. Type a question in everyday language — a definition, a comparison, a plan, a translation — and the assistant replies in a conversational thread. You can keep asking follow-up questions in the same chat, and the assistant understands the context of the conversation as it continues.',
    bullets: [
      'Free-form text chat with streaming, real-time responses.',
      'Understands context within a conversation, so follow-up questions work naturally.',
      'Works in the same chat on desktop and mobile.',
      'Responses can be copied or downloaded from the chat itself.',
    ],
    howItWorks: [
      'Open GoxNepAI and start a new chat.',
      'Type your question in plain language and send it.',
      'Read the reply as it arrives; keep the conversation going with follow-ups.',
      'Copy, download or share the response when you need it elsewhere.',
    ],
  },
  {
    slug: 'ai-coding-assistance',
    title: 'AI Coding Assistance',
    shortTitle: 'Coding Help',
    icon: Code2,
    status: 'available',
    summary:
      'Explain, debug and improve code in many languages, with examples you can copy.',
    description:
      'GoxNepAI helps with programming questions: explaining how a piece of code works, finding and fixing errors, writing new functions from a description, and suggesting improvements. Code is shown in readable, copyable blocks, and you can paste your own code into the chat to work through it together.',
    bullets: [
      'Explain existing code in plain language.',
      'Help find and fix errors and unexpected behaviour.',
      'Write new code from a plain-language description.',
      'Suggest refactoring and performance improvements.',
      'Formatted, copy-ready code blocks in the chat.',
    ],
    howItWorks: [
      'Start a chat and paste your code or describe what you want to build.',
      'Ask a specific question: “why does this fail?”, “add validation”, “make it faster”.',
      'Review the explanation and the suggested code.',
      'Copy the code block back into your project.',
    ],
  },
  {
    slug: 'ai-image-generation',
    title: 'AI Image Generation',
    shortTitle: 'Image Generation',
    icon: ImagePlus,
    status: 'available',
    summary:
      'Describe a picture in words and GoxNepAI creates an original image for you.',
    description:
      'Describe the picture you want — a scene, a style, a mood — and GoxNepAI generates an original image from that description. Generated images appear directly in the chat, where you can view them, download them, or ask for another variation by refining your description.',
    bullets: [
      'Create original images from a text description.',
      'Refine results by describing changes in a follow-up message.',
      'Images appear inline in the conversation.',
      'Download finished images from the chat.',
    ],
    howItWorks: [
      'Start a chat and describe the image you want in as much detail as you like.',
      'Send the message and wait a few seconds for the image to be generated.',
      'View the result in the chat; refine your description for variations.',
      'Download the image when you are happy with it.',
    ],
  },
  {
    slug: 'ai-web-search',
    title: 'AI Web Search',
    shortTitle: 'Web Search',
    icon: Globe,
    status: 'available',
    summary:
      'Get answers grounded in current web results, with sources referenced in the reply.',
    description:
      'When a question needs up-to-date information — news, prices, recent releases, current events — GoxNepAI can search the web and compose an answer from what it finds. The reply summarizes the relevant results and keeps references, so you can see where the information comes from instead of relying on memory alone.',
    bullets: [
      'Answers questions that need recent, real-world information.',
      'Composes a summarized answer from live web results.',
      'References the sources used so you can verify the answer.',
      'Available on demand whenever a query needs fresh data.',
    ],
    howItWorks: [
      'Ask a question that needs current information (for example about news or releases).',
      'GoxNepAI searches the web for relevant, recent results.',
      'Read the summarized answer with its references.',
      'Follow up in the same chat for deeper questions.',
    ],
  },
  {
    slug: 'ai-image-understanding',
    title: 'AI Image Understanding',
    shortTitle: 'Image Understanding',
    icon: Eye,
    status: 'available',
    summary:
      'Upload or attach an image and ask questions about what is in it.',
    description:
      'GoxNepAI can look at images you share in the chat. Attach a photo, screenshot or diagram and ask about it: what does this error message say, what is in this picture, can you transcribe this text, explain this chart. The assistant describes and reasons about the image content in its reply.',
    bullets: [
      'Attach images such as photos, screenshots or diagrams to a chat.',
      'Ask questions about the content of the image.',
      'Useful for reading text in screenshots, explaining charts and describing pictures.',
      'Works together with normal chat follow-up questions.',
    ],
    howItWorks: [
      'In a chat, attach the image you want to ask about.',
      'Type your question — for example “what does this error mean?”.',
      'Read the assistant’s answer about the image content.',
      'Continue with follow-up questions about the same image.',
    ],
  },
  {
    slug: 'voice-input-and-responses',
    title: 'Voice Input & Voice Responses',
    shortTitle: 'Voice',
    icon: Mic,
    status: 'available',
    summary:
      'Speak instead of typing, and have answers read aloud to you.',
    description:
      'GoxNepAI supports hands-free use in both directions. You can dictate your message with voice input instead of typing, and you can have responses read aloud with voice playback — useful when you are on the move, multitasking, or prefer listening to reading.',
    bullets: [
      'Voice input: dictate your prompt instead of typing.',
      'Voice responses: have replies read aloud.',
      'Available wherever the chat works — desktop and mobile.',
      'Both directions can be used independently.',
    ],
    howItWorks: [
      'Tap the microphone button in the chat to start dictating.',
      'Speak your message; it is converted to text and sent.',
      'Tap the speaker control on a response to hear it read aloud.',
      'Stop playback at any time.',
    ],
  },
  {
    slug: 'thinking-mode',
    title: 'Thinking Mode',
    shortTitle: 'Thinking Mode',
    icon: Brain,
    status: 'available',
    summary:
      'Ask the assistant to reason step by step for harder problems before answering.',
    description:
      'For complicated questions — multi-step problems, tricky logic, careful analysis — Thinking Mode lets the assistant reason through the problem step by step before giving its final answer. It is a mode you turn on when you want more careful reasoning, and turn off when you want quick answers to simple questions.',
    bullets: [
      'Toggle it on for harder questions that benefit from step-by-step reasoning.',
      'The assistant works through the problem before answering.',
      'Leave it off for quick, simple questions.',
      'Available in the same chat — switch per message or per conversation.',
    ],
    howItWorks: [
      'Enable Thinking Mode from the chat controls when you have a hard question.',
      'Ask your question as usual.',
      'The assistant reasons step by step, then gives a considered answer.',
      'Disable it again for everyday quick questions.',
    ],
  },
  {
    slug: 'chat-history-and-management',
    title: 'Chat History & Management',
    shortTitle: 'Chat History',
    icon: History,
    status: 'available',
    summary:
      'Every conversation is saved to your account, organized and searchable.',
    description:
      'Chats are saved to your account automatically, so you can return to any conversation later and continue where you left off. The history sidebar keeps your conversations organized, and gives you the tools to manage them: start new chats, rename conversations to meaningful titles, pin the ones you return to, and delete what you no longer need.',
    bullets: [
      'Conversations are saved automatically to your account.',
      'Return to any past chat and continue it.',
      'History sidebar keeps conversations organized.',
      'Works together with new, rename, pin and delete controls (see below).',
    ],
    howItWorks: [
      'Sign in and chat — conversations are stored automatically.',
      'Open the history sidebar to see your past chats.',
      'Select a chat to reopen and continue it.',
      'Keep the sidebar tidy with rename, pin and delete.',
    ],
  },
  {
    slug: 'new-rename-pin-delete-chat',
    title: 'New, Rename, Pin & Delete Chat',
    shortTitle: 'Chat Tools',
    icon: FolderEdit,
    status: 'available',
    summary:
      'Full control over your conversation list: start fresh, rename, pin and remove chats.',
    description:
      'Your conversation list is fully manageable. Start a new chat at any time for a fresh topic. Rename any conversation so its title means something to you. Pin the chats you use often so they stay at the top of the list. Delete conversations you no longer need, and the list stays clean and yours.',
    bullets: [
      'New chat: start a fresh conversation at any time.',
      'Rename: give chats meaningful titles.',
      'Pin: keep important chats at the top of your history.',
      'Delete: remove conversations you no longer want.',
    ],
    howItWorks: [
      'Use the New Chat button to begin a fresh conversation.',
      'Open the chat menu (usually a small menu icon next to each chat) to rename it.',
      'Pin from the same menu to keep a chat at the top.',
      'Delete from the same menu when a chat is no longer needed.',
    ],
  },
  {
    slug: 'share-copy-download',
    title: 'Share, Copy & Download Responses',
    shortTitle: 'Share & Export',
    icon: Share2,
    status: 'available',
    summary:
      'Take any response with you: copy it, download it, or share it with others.',
    description:
      'Every response can leave the app with you. Copy a reply straight to your clipboard, download it as a file for your records, or share it with someone else. Generated images can be downloaded too, so anything GoxNepAI produces is easy to save and reuse wherever you need it.',
    bullets: [
      'Copy any response to your clipboard with one tap.',
      'Download responses as files to keep.',
      'Share responses with other people or apps.',
      'Download generated images from the chat.',
    ],
    howItWorks: [
      'Hover or tap a response to reveal its action buttons.',
      'Choose copy, download or share.',
      'For images, use the download control on the generated image.',
      'Paste or attach the content wherever you need it.',
    ],
  },
  {
    slug: 'login-and-user-accounts',
    title: 'Login & User Accounts',
    shortTitle: 'Accounts',
    icon: LogIn,
    status: 'available',
    summary:
      'Create a personal account so your chats, settings and history stay yours.',
    description:
      'Creating an account keeps your experience personal and consistent: your chat history, pinned conversations and subscription status belong to your account and follow you across devices. Sign in on any device and your history is there.',
    bullets: [
      'Create an account with your email address.',
      'Sign in on any device to reach the same history.',
      'Your chats and settings are tied to your account, not the device.',
      'Signing out keeps your history safe in the account.',
    ],
    howItWorks: [
      'Open GoxNepAI and choose sign up.',
      'Register with your email address and a password.',
      'Sign in with the same details on any device.',
      'Your chats, pins and subscription come with the account.',
    ],
  },
  {
    slug: 'subscription-information',
    title: 'Subscription Information',
    shortTitle: 'Subscriptions',
    icon: CreditCard,
    status: 'available',
    summary:
      'Paid plans that add capacity on top of the free experience, managed in-app.',
    description:
      'GoxNepAI can be used for free, and paid subscription plans are available for heavier use. Subscriptions are managed inside the app: you can see your current plan, what it includes, and manage it from your account. Details of the current plans and pricing are shown in the app itself, so what you see there is always accurate.',
    bullets: [
      'A free experience is available.',
      'Paid plans add capacity for heavier use.',
      'Your current plan is visible in your account.',
      'Plan management happens inside the app.',
    ],
    howItWorks: [
      'Sign in and open the subscription section of your account.',
      'Compare the plans and what each includes.',
      'Choose a plan and follow the payment steps shown in the app.',
      'Manage or review your plan any time from the same place.',
    ],
  },
  {
    slug: 'referral-program',
    title: 'Referral Program',
    shortTitle: 'Referrals',
    icon: Gift,
    status: 'available',
    summary:
      'Invite friends with your personal referral link and earn rewards.',
    description:
      'Every account gets a personal referral link. Share it with friends: when someone joins through your link, the referral is recorded to your account and you earn the referral rewards described in the app. It is the simplest way to help GoxNepAI grow — and to get something back for it.',
    bullets: [
      'A personal referral link is generated for your account.',
      'Share the link with friends and colleagues.',
      'Referrals through your link are recorded to your account.',
      'Rewards for referrals are described in the app.',
    ],
    howItWorks: [
      'Sign in and open the referral section.',
      'Copy your personal referral link.',
      'Share it with people you think will like GoxNepAI.',
      'Track your referrals and rewards in the same place.',
    ],
  },
  {
    slug: 'admin-panel',
    title: 'Admin Panel',
    shortTitle: 'Admin Panel',
    icon: ShieldCheck,
    status: 'available',
    summary:
      'A private control area for the site owner — not part of the public app.',
    description:
      'The admin panel is a private, access-controlled area used by the GoxNepAI owner to operate the service — for example reviewing account activity and managing operational data. It is not part of the public app and is not accessible to regular users; this page simply documents that it exists and what it is for.',
    bullets: [
      'Private control area for the site owner only.',
      'Used for operating and overseeing the service.',
      'Not accessible to regular user accounts.',
      'Not advertised as a user-facing feature.',
    ],
    howItWorks: [
      'The admin panel is not something you sign up for.',
      'Access is limited to the GoxNepAI owner.',
      'If you believe you need admin help, use the Contact page instead.',
    ],
  },
  {
    slug: 'ai-video-generation',
    title: 'AI Video Generation',
    shortTitle: 'Video Generation',
    icon: Clock,
    status: 'coming-soon',
    summary:
      'Video generation from text descriptions — planned, not yet available.',
    description:
      'We plan to bring AI video generation to GoxNepAI: describing a short video in words and having it generated for you. This feature is not implemented yet — it cannot be used today in the app or on the website. Nothing on this site offers video generation as a working feature, and we will update this page honestly when that changes.',
    bullets: [
      'Status: coming soon — not yet implemented.',
      'Planned: generate short videos from a text description.',
      'Not available in the app or on the website today.',
      'This page will be updated when the feature launches.',
    ],
    howItWorks: [
      'There are no steps yet — the feature is not available.',
      'When it launches, this page will explain exactly how to use it.',
      'Follow the site for the announcement.',
    ],
  },
];

export const AVAILABLE_FEATURES = FEATURES.filter((f) => f.status === 'available');
export const COMING_SOON_FEATURES = FEATURES.filter((f) => f.status === 'coming-soon');

export function getFeature(slug: string): Feature | undefined {
  return FEATURES.find((f) => f.slug === slug);
}
