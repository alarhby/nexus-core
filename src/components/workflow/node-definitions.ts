import { NodeDefinition } from '@/types';

export const nodeDefinitions: NodeDefinition[] = [
  // === AI Nodes ===
  {
    type: 'llm-provider',
    label: 'مزود LLM',
    category: 'ai',
    description: 'الاتصال بنماذج اللغة (OpenAI, Claude, Gemini)',
    icon: 'Brain',
    color: '#8B5CF6',
    inputs: 1,
    outputs: 1,
    defaultData: {
      category: 'ai',
      config: {}
    }
  },
  {
    type: 'chat-model',
    label: 'نموذج محادثة',
    category: 'ai',
    description: 'نموذج للرد على المحادثات',
    icon: 'MessageSquare',
    color: '#8B5CF6',
    inputs: 1,
    outputs: 1,
    defaultData: {
      category: 'ai',
      config: {}
    }
  },
  {
    type: 'embeddings',
    label: 'Embeddings',
    category: 'ai',
    description: 'تحويل النص إلى متجهات رقمية',
    icon: 'Binary',
    color: '#8B5CF6',
    inputs: 1,
    outputs: 1,
    defaultData: {
      category: 'ai',
      config: {}
    }
  },
  {
    type: 'prompt-template',
    label: 'قالب Prompt',
    category: 'ai',
    description: 'إنشاء قوالب prompts مع متغيرات',
    icon: 'FileText',
    color: '#8B5CF6',
    inputs: 1,
    outputs: 1,
    defaultData: {
      category: 'ai',
      template: 'أنت مساعد مفيد. أجب على السؤال التالي: {question}',
      config: {}
    }
  },

  // === RAG Nodes ===
  {
    type: 'vector-store',
    label: 'Vector Store',
    category: 'rag',
    description: 'تخزين واسترجاع المتجهات (Pinecone, Chroma, Qdrant)',
    icon: 'Database',
    color: '#10B981',
    inputs: 2,
    outputs: 1,
    defaultData: {
      category: 'rag',
      config: {}
    }
  },
  {
    type: 'document-loader',
    label: 'محمل المستندات',
    category: 'rag',
    description: 'تحميل المستندات (PDF, CSV, Text, Web)',
    icon: 'FileUp',
    color: '#10B981',
    inputs: 0,
    outputs: 1,
    defaultData: {
      category: 'rag',
      config: {}
    }
  },
  {
    type: 'text-splitter',
    label: 'تقسيم النص',
    category: 'rag',
    description: 'تقسيم النص إلى أجزاء صغيرة',
    icon: 'Scissors',
    color: '#10B981',
    inputs: 1,
    outputs: 1,
    defaultData: {
      category: 'rag',
      config: {}
    }
  },
  {
    type: 'retriever',
    label: 'مسترجع',
    category: 'rag',
    description: 'استرجاع المستندات ذات الصلة',
    icon: 'Search',
    color: '#10B981',
    inputs: 1,
    outputs: 1,
    defaultData: {
      category: 'rag',
      config: {}
    }
  },

  // === Memory Nodes ===
  {
    type: 'buffer-memory',
    label: 'ذاكرة مؤقتة',
    category: 'memory',
    description: 'حفظ آخر N رسالة من المحادثة',
    icon: 'MemoryStick',
    color: '#F59E0B',
    inputs: 1,
    outputs: 1,
    defaultData: {
      category: 'memory',
      config: {}
    }
  },
  {
    type: 'window-memory',
    label: 'ذاكرة نافذة',
    category: 'memory',
    description: 'حفظ الرسائل ضمن نافذة زمنية',
    icon: 'Clock',
    color: '#F59E0B',
    inputs: 1,
    outputs: 1,
    defaultData: {
      category: 'memory',
      config: {}
    }
  },
  {
    type: 'summary-memory',
    label: 'ذاكرة ملخصة',
    category: 'memory',
    description: 'تلخيص المحادثة تلقائياً',
    icon: 'FileText',
    color: '#F59E0B',
    inputs: 1,
    outputs: 1,
    defaultData: {
      category: 'memory',
      config: {}
    }
  },

  // === Tools Nodes ===
  {
    type: 'web-search',
    label: 'بحث ويب',
    category: 'tools',
    description: 'البحث في الويب (Google, Serper)',
    icon: 'Globe',
    color: '#EF4444',
    inputs: 1,
    outputs: 1,
    defaultData: {
      category: 'tools',
      config: {}
    }
  },
  {
    type: 'calculator',
    label: 'آلة حاسبة',
    category: 'tools',
    description: 'إجراء عمليات حسابية',
    icon: 'Calculator',
    color: '#EF4444',
    inputs: 1,
    outputs: 1,
    defaultData: {
      category: 'tools',
      config: {}
    }
  },
  {
    type: 'http-request',
    label: 'طلب HTTP',
    category: 'tools',
    description: 'إرسال طلبات HTTP API',
    icon: 'Globe',
    color: '#EF4444',
    inputs: 1,
    outputs: 1,
    defaultData: {
      category: 'tools',
      config: { method: 'GET' }
    }
  },
  {
    type: 'wikipedia',
    label: 'ويكيبيديا',
    category: 'tools',
    description: 'البحث في ويكيبيديا',
    icon: 'BookOpen',
    color: '#EF4444',
    inputs: 1,
    outputs: 1,
    defaultData: {
      category: 'tools',
      config: {}
    }
  },
  {
    type: 'code-interpreter',
    label: 'مفسر كود',
    category: 'tools',
    description: 'تنفيذ كود Python/JavaScript',
    icon: 'Code',
    color: '#EF4444',
    inputs: 1,
    outputs: 1,
    defaultData: {
      category: 'tools',
      config: {}
    }
  },
  {
    type: 'custom-tool',
    label: 'أداة مخصصة',
    category: 'tools',
    description: 'إنشاء أداة مخصصة',
    icon: 'Wrench',
    color: '#EF4444',
    inputs: 1,
    outputs: 1,
    defaultData: {
      category: 'tools',
      config: {}
    }
  },

  // === Output Parsers ===
  {
    type: 'json-parser',
    label: 'محلل JSON',
    category: 'parsers',
    description: 'تحويل الإخراج إلى JSON',
    icon: 'Braces',
    color: '#06B6D4',
    inputs: 1,
    outputs: 1,
    defaultData: {
      category: 'parsers',
      config: {}
    }
  },
  {
    type: 'structured-output',
    label: 'إخراج منظم',
    category: 'parsers',
    description: 'تنسيق الإخراج بشكل منظم',
    icon: 'LayoutList',
    color: '#06B6D4',
    inputs: 1,
    outputs: 1,
    defaultData: {
      category: 'parsers',
      config: {}
    }
  },
  {
    type: 'list-parser',
    label: 'محلل قائمة',
    category: 'parsers',
    description: 'تحويل الإخراج إلى قائمة',
    icon: 'List',
    color: '#06B6D4',
    inputs: 1,
    outputs: 1,
    defaultData: {
      category: 'parsers',
      config: {}
    }
  },

  // === Chains ===
  {
    type: 'llm-chain',
    label: 'سلسلة LLM',
    category: 'chains',
    description: 'سلسلة نموذج لغة بسيطة',
    icon: 'Link',
    color: '#EC4899',
    inputs: 2,
    outputs: 1,
    defaultData: {
      category: 'chains',
      config: {}
    }
  },
  {
    type: 'conversation-chain',
    label: 'سلسلة محادثة',
    category: 'chains',
    description: 'سلسلة محادثة مع ذاكرة',
    icon: 'MessagesSquare',
    color: '#EC4899',
    inputs: 2,
    outputs: 1,
    defaultData: {
      category: 'chains',
      config: {}
    }
  },
  {
    type: 'retrieval-qa-chain',
    label: 'سلسلة سؤال وجواب',
    category: 'chains',
    description: 'سلسلة سؤال وجواب مع استرجاع',
    icon: 'HelpCircle',
    color: '#EC4899',
    inputs: 2,
    outputs: 1,
    defaultData: {
      category: 'chains',
      config: {}
    }
  },
  {
    type: 'sequential-chain',
    label: 'سلسلة متسلسلة',
    category: 'chains',
    description: 'تنفيذ سلسلة من العمليات بالتتابع',
    icon: 'GitBranch',
    color: '#EC4899',
    inputs: 1,
    outputs: 1,
    defaultData: {
      category: 'chains',
      config: {}
    }
  },

  // === Triggers ===
  {
    type: 'webhook-trigger',
    label: 'Webhook',
    category: 'triggers',
    description: 'استقبال طلبات Webhook',
    icon: 'Webhook',
    color: '#6366F1',
    inputs: 0,
    outputs: 1,
    defaultData: {
      category: 'triggers',
      webhookPath: '/webhook',
      config: {}
    }
  },
  {
    type: 'schedule-trigger',
    label: 'جدولة',
    category: 'triggers',
    description: 'تشغيل مجدول (Cron)',
    icon: 'Calendar',
    color: '#6366F1',
    inputs: 0,
    outputs: 1,
    defaultData: {
      category: 'triggers',
      schedule: '0 * * * *',
      config: {}
    }
  },
  {
    type: 'manual-trigger',
    label: 'تشغيل يدوي',
    category: 'triggers',
    description: 'تشغيل يدوي بضغطة زر',
    icon: 'Play',
    color: '#6366F1',
    inputs: 0,
    outputs: 1,
    defaultData: {
      category: 'triggers',
      config: {}
    }
  },
  {
    type: 'chat-trigger',
    label: 'محادثة',
    category: 'triggers',
    description: 'تشغيل عبر المحادثة',
    icon: 'MessageCircle',
    color: '#6366F1',
    inputs: 0,
    outputs: 1,
    defaultData: {
      category: 'triggers',
      config: {}
    }
  },

  // === Logic ===
  {
    type: 'condition',
    label: 'شرط',
    category: 'logic',
    description: 'تفرع شرطي If/Else',
    icon: 'GitFork',
    color: '#84CC16',
    inputs: 1,
    outputs: 2,
    defaultData: {
      category: 'logic',
      condition: '',
      config: {}
    }
  },
  {
    type: 'loop',
    label: 'حلقة تكرار',
    category: 'logic',
    description: 'تكرار على قائمة من العناصر',
    icon: 'Repeat',
    color: '#84CC16',
    inputs: 1,
    outputs: 2,
    defaultData: {
      category: 'logic',
      config: {}
    }
  },
  {
    type: 'switch',
    label: 'تبديل',
    category: 'logic',
    description: 'تبديل بين مسارات متعددة',
    icon: 'Route',
    color: '#84CC16',
    inputs: 1,
    outputs: 3,
    defaultData: {
      category: 'logic',
      config: {}
    }
  },
  {
    type: 'merge',
    label: 'دمج',
    category: 'logic',
    description: 'دمج عدة مسارات',
    icon: 'GitMerge',
    color: '#84CC16',
    inputs: 3,
    outputs: 1,
    defaultData: {
      category: 'logic',
      config: {}
    }
  },
  {
    type: 'delay',
    label: 'تأخير',
    category: 'logic',
    description: 'تأخير التنفيذ لفترة محددة',
    icon: 'Timer',
    color: '#84CC16',
    inputs: 1,
    outputs: 1,
    defaultData: {
      category: 'logic',
      delayMs: 1000,
      config: {}
    }
  },

  // === Transform ===
  {
    type: 'json-transform',
    label: 'تحويل JSON',
    category: 'transform',
    description: 'تحويل وتعديل بيانات JSON',
    icon: 'FileJson',
    color: '#F97316',
    inputs: 1,
    outputs: 1,
    defaultData: {
      category: 'transform',
      config: {}
    }
  },
  {
    type: 'template',
    label: 'قالب',
    category: 'transform',
    description: 'إنشاء نص من قالب',
    icon: 'FileType',
    color: '#F97316',
    inputs: 1,
    outputs: 1,
    defaultData: {
      category: 'transform',
      config: {}
    }
  },
  {
    type: 'code-runner',
    label: 'تشغيل كود',
    category: 'transform',
    description: 'تنفيذ كود JavaScript/Python',
    icon: 'Terminal',
    color: '#F97316',
    inputs: 1,
    outputs: 1,
    defaultData: {
      category: 'transform',
      language: 'javascript',
      code: '// أكتب الكود هنا\nreturn input;',
      config: {}
    }
  },

  // === Integrations ===
  {
    type: 'slack',
    label: 'Slack',
    category: 'integrations',
    description: 'إرسال رسائل إلى Slack',
    icon: 'Hash',
    color: '#4A154B',
    inputs: 1,
    outputs: 1,
    defaultData: {
      category: 'integrations',
      service: 'slack',
      config: {}
    }
  },
  {
    type: 'discord',
    label: 'Discord',
    category: 'integrations',
    description: 'إرسال رسائل إلى Discord',
    icon: 'MessageSquare',
    color: '#5865F2',
    inputs: 1,
    outputs: 1,
    defaultData: {
      category: 'integrations',
      service: 'discord',
      config: {}
    }
  },
  {
    type: 'email',
    label: 'بريد إلكتروني',
    category: 'integrations',
    description: 'إرسال رسائل بريد إلكتروني',
    icon: 'Mail',
    color: '#EA4335',
    inputs: 1,
    outputs: 1,
    defaultData: {
      category: 'integrations',
      service: 'email',
      config: {}
    }
  },
  {
    type: 'google-sheets',
    label: 'Google Sheets',
    category: 'integrations',
    description: 'قراءة وكتابة في Google Sheets',
    icon: 'Table',
    color: '#34A853',
    inputs: 1,
    outputs: 1,
    defaultData: {
      category: 'integrations',
      service: 'sheets',
      config: {}
    }
  },
  {
    type: 'notion',
    label: 'Notion',
    category: 'integrations',
    description: 'التكامل مع Notion',
    icon: 'Notebook',
    color: '#000000',
    inputs: 1,
    outputs: 1,
    defaultData: {
      category: 'integrations',
      service: 'notion',
      config: {}
    }
  },
  {
    type: 'github',
    label: 'GitHub',
    category: 'integrations',
    description: 'التكامل مع GitHub',
    icon: 'Github',
    color: '#181717',
    inputs: 1,
    outputs: 1,
    defaultData: {
      category: 'integrations',
      service: 'github',
      config: {}
    }
  }
];

// Get nodes by category
export const getNodesByCategory = (category: string) => {
  return nodeDefinitions.filter(node => node.category === category);
};

// Get node definition by type
export const getNodeDefinition = (type: string) => {
  return nodeDefinitions.find(node => node.type === type);
};

// Categories with Arabic labels
export const categories = [
  { id: 'ai', label: 'الذكاء الاصطناعي', icon: 'Brain', color: '#8B5CF6' },
  { id: 'rag', label: 'RAG', icon: 'Database', color: '#10B981' },
  { id: 'memory', label: 'الذاكرة', icon: 'MemoryStick', color: '#F59E0B' },
  { id: 'tools', label: 'الأدوات', icon: 'Wrench', color: '#EF4444' },
  { id: 'parsers', label: 'المحللات', icon: 'Braces', color: '#06B6D4' },
  { id: 'chains', label: 'السلاسل', icon: 'Link', color: '#EC4899' },
  { id: 'triggers', label: 'المشغلات', icon: 'Zap', color: '#6366F1' },
  { id: 'logic', label: 'المنطق', icon: 'GitFork', color: '#84CC16' },
  { id: 'transform', label: 'التحويل', icon: 'Shuffle', color: '#F97316' },
  { id: 'integrations', label: 'التكاملات', icon: 'Plug', color: '#71717A' }
];
