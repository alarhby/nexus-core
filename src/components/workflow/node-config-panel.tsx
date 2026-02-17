'use client';

import { useState } from 'react';
import { X, Settings, FileText, Code } from 'lucide-react';
import { useWorkflowStore } from '@/stores/workflow-store';
import { getNodeDefinition } from './node-definitions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';

export default function NodeConfigPanel() {
  const { nodes, selectedNode, updateNode, removeNode, setSelectedNode } = useWorkflowStore();
  const [activeTab, setActiveTab] = useState('settings');

  const node = nodes.find(n => n.id === selectedNode);
  const definition = node ? getNodeDefinition(node.type || '') : null;

  if (!node || !definition) {
    return (
      <div className="w-80 bg-gray-50 border-r border-gray-200 h-full flex items-center justify-center">
        <div className="text-center p-4">
          <Settings className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 text-sm">اختر عقدة لتكوينها</p>
        </div>
      </div>
    );
  }

  const handleClose = () => setSelectedNode(null);

  // Helper to get/set config values
  const getConfig = (key: string, defaultValue: any = '') => {
    return (node.data as any)?.[key] ?? (node.data as any)?.config?.[key] ?? defaultValue;
  };

  const setConfig = (key: string, value: any) => {
    updateNode(node.id, { 
      ...node.data, 
      [key]: value,
      config: { ...(node.data as any).config, [key]: value }
    } as any);
  };

  const renderConfigFields = () => {
    const nodeType = node.type;

    // === AI Nodes ===
    if (nodeType === 'llm-provider') {
      return (
        <div className="space-y-4">
          <div>
            <Label>المزود</Label>
            <Select value={getConfig('provider', 'openai')} onValueChange={(v) => setConfig('provider', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="openai">OpenAI</SelectItem>
                <SelectItem value="anthropic">Anthropic (Claude)</SelectItem>
                <SelectItem value="google">Google (Gemini)</SelectItem>
                <SelectItem value="azure">Azure OpenAI</SelectItem>
                <SelectItem value="ollama">Ollama (محلي)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>API Key</Label>
            <Input type="password" placeholder="sk-..." value={getConfig('apiKey', '')} onChange={(e) => setConfig('apiKey', e.target.value)} />
          </div>
          <div>
            <Label>النموذج</Label>
            <Select value={getConfig('model', 'gpt-4')} onValueChange={(v) => setConfig('model', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="gpt-4o">GPT-4o</SelectItem>
                <SelectItem value="gpt-4-turbo">GPT-4 Turbo</SelectItem>
                <SelectItem value="gpt-4">GPT-4</SelectItem>
                <SelectItem value="gpt-3.5-turbo">GPT-3.5 Turbo</SelectItem>
                <SelectItem value="claude-3-opus">Claude 3 Opus</SelectItem>
                <SelectItem value="claude-3-sonnet">Claude 3 Sonnet</SelectItem>
                <SelectItem value="gemini-pro">Gemini Pro</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>الحرارة: {getConfig('temperature', 0.7)}</Label>
            <Slider value={[getConfig('temperature', 0.7)]} onValueChange={([v]) => setConfig('temperature', v)} min={0} max={2} step={0.1} />
          </div>
          <div>
            <Label>الحد الأقصى للرموز</Label>
            <Input type="number" value={getConfig('maxTokens', 2000)} onChange={(e) => setConfig('maxTokens', parseInt(e.target.value))} />
          </div>
        </div>
      );
    }

    if (nodeType === 'chat-model') {
      return (
        <div className="space-y-4">
          <div>
            <Label>نموذج المحادثة</Label>
            <Select value={getConfig('chatModel', 'gpt-4')} onValueChange={(v) => setConfig('chatModel', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="gpt-4o">GPT-4o</SelectItem>
                <SelectItem value="gpt-4-turbo">GPT-4 Turbo</SelectItem>
                <SelectItem value="claude-3-sonnet">Claude 3 Sonnet</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>رسالة النظام</Label>
            <Textarea placeholder="أنت مساعد مفيد..." value={getConfig('systemMessage', '')} onChange={(e) => setConfig('systemMessage', e.target.value)} rows={3} />
          </div>
          <div>
            <Label>الحرارة: {getConfig('temperature', 0.7)}</Label>
            <Slider value={[getConfig('temperature', 0.7)]} onValueChange={([v]) => setConfig('temperature', v)} min={0} max={2} step={0.1} />
          </div>
        </div>
      );
    }

    if (nodeType === 'embeddings') {
      return (
        <div className="space-y-4">
          <div>
            <Label>المزود</Label>
            <Select value={getConfig('provider', 'openai')} onValueChange={(v) => setConfig('provider', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="openai">OpenAI</SelectItem>
                <SelectItem value="cohere">Cohere</SelectItem>
                <SelectItem value="huggingface">HuggingFace</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>النموذج</Label>
            <Select value={getConfig('model', 'text-embedding-3-small')} onValueChange={(v) => setConfig('model', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="text-embedding-3-small">text-embedding-3-small</SelectItem>
                <SelectItem value="text-embedding-3-large">text-embedding-3-large</SelectItem>
                <SelectItem value="text-embedding-ada-002">ada-002</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>أبعاد المتجه</Label>
            <Input type="number" value={getConfig('dimensions', 1536)} onChange={(e) => setConfig('dimensions', parseInt(e.target.value))} />
          </div>
        </div>
      );
    }

    if (nodeType === 'prompt-template') {
      return (
        <div className="space-y-4">
          <div>
            <Label>القالب</Label>
            <Textarea placeholder="أدخل القالب مع المتغيرات بين {}" value={getConfig('template', '')} onChange={(e) => setConfig('template', e.target.value)} rows={6} className="font-mono text-sm" />
            <p className="text-xs text-gray-500 mt-1">استخدم {'{variable}'} للمتغيرات</p>
          </div>
          <div>
            <Label>المتغيرات (مفصولة بفاصلة)</Label>
            <Input placeholder="name, question, context" value={getConfig('variables', '')} onChange={(e) => setConfig('variables', e.target.value)} />
          </div>
        </div>
      );
    }

    // === RAG Nodes ===
    if (nodeType === 'vector-store') {
      return (
        <div className="space-y-4">
          <div>
            <Label>المزود</Label>
            <Select value={getConfig('provider', 'memory')} onValueChange={(v) => setConfig('provider', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="memory">في الذاكرة</SelectItem>
                <SelectItem value="pinecone">Pinecone</SelectItem>
                <SelectItem value="weaviate">Weaviate</SelectItem>
                <SelectItem value="chroma">Chroma</SelectItem>
                <SelectItem value="qdrant">Qdrant</SelectItem>
                <SelectItem value="pgvector">pgvector</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {getConfig('provider') !== 'memory' && (
            <>
              <div>
                <Label>API Key</Label>
                <Input type="password" value={getConfig('apiKey', '')} onChange={(e) => setConfig('apiKey', e.target.value)} />
              </div>
              <div>
                <Label>اسم الفهرس</Label>
                <Input placeholder="my-index" value={getConfig('indexName', '')} onChange={(e) => setConfig('indexName', e.target.value)} />
              </div>
              <div>
                <Label>المساحة (Namespace)</Label>
                <Input placeholder="default" value={getConfig('namespace', '')} onChange={(e) => setConfig('namespace', e.target.value)} />
              </div>
            </>
          )}
          <div>
            <Label>عدد النتائج: {getConfig('topK', 4)}</Label>
            <Slider value={[getConfig('topK', 4)]} onValueChange={([v]) => setConfig('topK', v)} min={1} max={20} step={1} />
          </div>
        </div>
      );
    }

    if (nodeType === 'document-loader') {
      return (
        <div className="space-y-4">
          <div>
            <Label>نوع المستند</Label>
            <Select value={getConfig('loaderType', 'pdf')} onValueChange={(v) => setConfig('loaderType', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="pdf">PDF</SelectItem>
                <SelectItem value="csv">CSV</SelectItem>
                <SelectItem value="text">نص</SelectItem>
                <SelectItem value="json">JSON</SelectItem>
                <SelectItem value="web">صفحة ويب</SelectItem>
                <SelectItem value="notion">Notion</SelectItem>
                <SelectItem value="confluence">Confluence</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {getConfig('loaderType') === 'web' && (
            <div>
              <Label>رابط الصفحة</Label>
              <Input placeholder="https://..." value={getConfig('url', '')} onChange={(e) => setConfig('url', e.target.value)} />
            </div>
          )}
          {getConfig('loaderType') === 'notion' && (
            <div>
              <Label>Notion API Key</Label>
              <Input type="password" value={getConfig('notionApiKey', '')} onChange={(e) => setConfig('notionApiKey', e.target.value)} />
            </div>
          )}
          <div>
            <Label>معرف المستند</Label>
            <Input placeholder="document-id" value={getConfig('documentId', '')} onChange={(e) => setConfig('documentId', e.target.value)} />
          </div>
        </div>
      );
    }

    if (nodeType === 'text-splitter') {
      return (
        <div className="space-y-4">
          <div>
            <Label>نوع التقسيم</Label>
            <Select value={getConfig('splitterType', 'recursive')} onValueChange={(v) => setConfig('splitterType', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="recursive">تقسيم تكراري</SelectItem>
                <SelectItem value="token">حسب الرموز</SelectItem>
                <SelectItem value="code">كود</SelectItem>
                <SelectItem value="markdown">Markdown</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>حجم الجزء: {getConfig('chunkSize', 1000)}</Label>
            <Slider value={[getConfig('chunkSize', 1000)]} onValueChange={([v]) => setConfig('chunkSize', v)} min={100} max={4000} step={100} />
          </div>
          <div>
            <Label>التداخل: {getConfig('chunkOverlap', 200)}</Label>
            <Slider value={[getConfig('chunkOverlap', 200)]} onValueChange={([v]) => setConfig('chunkOverlap', v)} min={0} max={500} step={50} />
          </div>
          <div>
            <Label>الفاصل</Label>
            <Input placeholder="\n\n" value={getConfig('separator', '\n\n')} onChange={(e) => setConfig('separator', e.target.value)} />
          </div>
        </div>
      );
    }

    if (nodeType === 'retriever') {
      return (
        <div className="space-y-4">
          <div>
            <Label>نوع المسترجع</Label>
            <Select value={getConfig('retrieverType', 'vector')} onValueChange={(v) => setConfig('retrieverType', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="vector">Vector Store</SelectItem>
                <SelectItem value="multi-query">Multi-Query</SelectItem>
                <SelectItem value="contextual">Contextual</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>عدد النتائج: {getConfig('topK', 4)}</Label>
            <Slider value={[getConfig('topK', 4)]} onValueChange={([v]) => setConfig('topK', v)} min={1} max={20} step={1} />
          </div>
          <div>
            <Label>عتبة التشابه: {getConfig('scoreThreshold', 0.5)}</Label>
            <Slider value={[getConfig('scoreThreshold', 0.5)]} onValueChange={([v]) => setConfig('scoreThreshold', v)} min={0} max={1} step={0.1} />
          </div>
        </div>
      );
    }

    // === Memory Nodes ===
    if (nodeType === 'buffer-memory') {
      return (
        <div className="space-y-4">
          <div>
            <Label>مفتاح الجلسة</Label>
            <Input placeholder="session_id" value={getConfig('sessionKey', 'session_id')} onChange={(e) => setConfig('sessionKey', e.target.value)} />
          </div>
          <div>
            <Label>الحد الأقصى للرسائل: {getConfig('maxMessages', 10)}</Label>
            <Slider value={[getConfig('maxMessages', 10)]} onValueChange={([v]) => setConfig('maxMessages', v)} min={1} max={50} step={1} />
          </div>
        </div>
      );
    }

    if (nodeType === 'window-memory') {
      return (
        <div className="space-y-4">
          <div>
            <Label>حجم النافذة: {getConfig('windowSize', 5)}</Label>
            <Slider value={[getConfig('windowSize', 5)]} onValueChange={([v]) => setConfig('windowSize', v)} min={1} max={20} step={1} />
          </div>
          <div>
            <Label>وحدة الوقت</Label>
            <Select value={getConfig('timeUnit', 'minutes')} onValueChange={(v) => setConfig('timeUnit', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="seconds">ثواني</SelectItem>
                <SelectItem value="minutes">دقائق</SelectItem>
                <SelectItem value="hours">ساعات</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );
    }

    if (nodeType === 'summary-memory') {
      return (
        <div className="space-y-4">
          <div>
            <Label>نموذج التلخيص</Label>
            <Select value={getConfig('summaryModel', 'gpt-3.5-turbo')} onValueChange={(v) => setConfig('summaryModel', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="gpt-3.5-turbo">GPT-3.5 Turbo</SelectItem>
                <SelectItem value="gpt-4">GPT-4</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>الحد الأقصى للرموز: {getConfig('maxTokens', 500)}</Label>
            <Slider value={[getConfig('maxTokens', 500)]} onValueChange={([v]) => setConfig('maxTokens', v)} min={100} max={2000} step={100} />
          </div>
        </div>
      );
    }

    // === Tools Nodes ===
    if (nodeType === 'web-search') {
      return (
        <div className="space-y-4">
          <div>
            <Label>المزود</Label>
            <Select value={getConfig('searchProvider', 'serper')} onValueChange={(v) => setConfig('searchProvider', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="serper">Serper</SelectItem>
                <SelectItem value="google">Google Custom Search</SelectItem>
                <SelectItem value="brave">Brave Search</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>API Key</Label>
            <Input type="password" value={getConfig('searchApiKey', '')} onChange={(e) => setConfig('searchApiKey', e.target.value)} />
          </div>
          <div>
            <Label>عدد النتائج: {getConfig('numResults', 5)}</Label>
            <Slider value={[getConfig('numResults', 5)]} onValueChange={([v]) => setConfig('numResults', v)} min={1} max={20} step={1} />
          </div>
        </div>
      );
    }

    if (nodeType === 'calculator') {
      return (
        <div className="space-y-4">
          <div>
            <Label>الدقة العشرية: {getConfig('precision', 2)}</Label>
            <Slider value={[getConfig('precision', 2)]} onValueChange={([v]) => setConfig('precision', v)} min={0} max={10} step={1} />
          </div>
          <div className="flex items-center justify-between">
            <Label>إرجاع النتيجة كرقم</Label>
            <Switch checked={getConfig('returnAsNumber', true)} onCheckedChange={(v) => setConfig('returnAsNumber', v)} />
          </div>
        </div>
      );
    }

    if (nodeType === 'http-request') {
      return (
        <div className="space-y-4">
          <div>
            <Label>الطريقة</Label>
            <Select value={getConfig('method', 'GET')} onValueChange={(v) => setConfig('method', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="GET">GET</SelectItem>
                <SelectItem value="POST">POST</SelectItem>
                <SelectItem value="PUT">PUT</SelectItem>
                <SelectItem value="DELETE">DELETE</SelectItem>
                <SelectItem value="PATCH">PATCH</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>الرابط</Label>
            <Input placeholder="https://api.example.com" value={getConfig('url', '')} onChange={(e) => setConfig('url', e.target.value)} />
          </div>
          <div>
            <Label>Headers (JSON)</Label>
            <Textarea placeholder='{"Authorization": "Bearer token"}' value={getConfig('headers', '')} onChange={(e) => setConfig('headers', e.target.value)} rows={3} className="font-mono text-sm" />
          </div>
          <div>
            <Label>Body (JSON)</Label>
            <Textarea placeholder='{"key": "value"}' value={getConfig('body', '')} onChange={(e) => setConfig('body', e.target.value)} rows={3} className="font-mono text-sm" />
          </div>
          <div>
            <Label>مهلة الانتظار (ثانية)</Label>
            <Input type="number" value={getConfig('timeout', 30)} onChange={(e) => setConfig('timeout', parseInt(e.target.value))} />
          </div>
        </div>
      );
    }

    if (nodeType === 'wikipedia') {
      return (
        <div className="space-y-4">
          <div>
            <Label>اللغة</Label>
            <Select value={getConfig('language', 'ar')} onValueChange={(v) => setConfig('language', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="ar">العربية</SelectItem>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="fr">Français</SelectItem>
                <SelectItem value="de">Deutsch</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>عدد النتائج: {getConfig('maxResults', 3)}</Label>
            <Slider value={[getConfig('maxResults', 3)]} onValueChange={([v]) => setConfig('maxResults', v)} min={1} max={10} step={1} />
          </div>
          <div className="flex items-center justify-between">
            <Label>جلب المحتوى الكامل</Label>
            <Switch checked={getConfig('loadFullContent', false)} onCheckedChange={(v) => setConfig('loadFullContent', v)} />
          </div>
        </div>
      );
    }

    if (nodeType === 'code-interpreter') {
      return (
        <div className="space-y-4">
          <div>
            <Label>اللغة</Label>
            <Select value={getConfig('language', 'python')} onValueChange={(v) => setConfig('language', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="python">Python</SelectItem>
                <SelectItem value="javascript">JavaScript</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>مهلة التنفيذ (ثانية)</Label>
            <Input type="number" value={getConfig('timeout', 30)} onChange={(e) => setConfig('timeout', parseInt(e.target.value))} />
          </div>
          <div className="flex items-center justify-between">
            <Label>البيئة المعزولة</Label>
            <Switch checked={getConfig('sandbox', true)} onCheckedChange={(v) => setConfig('sandbox', v)} />
          </div>
        </div>
      );
    }

    if (nodeType === 'custom-tool') {
      return (
        <div className="space-y-4">
          <div>
            <Label>اسم الأداة</Label>
            <Input placeholder="my_tool" value={getConfig('toolName', '')} onChange={(e) => setConfig('toolName', e.target.value)} />
          </div>
          <div>
            <Label>الوصف</Label>
            <Textarea placeholder="وصف ما تفعله الأداة..." value={getConfig('toolDescription', '')} onChange={(e) => setConfig('toolDescription', e.target.value)} rows={2} />
          </div>
          <div>
            <Label>الكود</Label>
            <Textarea placeholder="// تنفيذ الأداة هنا" value={getConfig('toolCode', '')} onChange={(e) => setConfig('toolCode', e.target.value)} rows={6} className="font-mono text-sm" />
          </div>
        </div>
      );
    }

    // === Parser Nodes ===
    if (nodeType === 'json-parser') {
      return (
        <div className="space-y-4">
          <div>
            <Label>مخطط JSON (Schema)</Label>
            <Textarea placeholder='{"type": "object", "properties": {...}}' value={getConfig('jsonSchema', '')} onChange={(e) => setConfig('jsonSchema', e.target.value)} rows={6} className="font-mono text-sm" />
          </div>
          <div className="flex items-center justify-between">
            <Label>التحقق الصارم</Label>
            <Switch checked={getConfig('strictValidation', true)} onCheckedChange={(v) => setConfig('strictValidation', v)} />
          </div>
        </div>
      );
    }

    if (nodeType === 'structured-output') {
      return (
        <div className="space-y-4">
          <div>
            <Label>اسم الحقل</Label>
            <Input placeholder="result" value={getConfig('fieldName', '')} onChange={(e) => setConfig('fieldName', e.target.value)} />
          </div>
          <div>
            <Label>النوع</Label>
            <Select value={getConfig('outputType', 'string')} onValueChange={(v) => setConfig('outputType', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="string">نص</SelectItem>
                <SelectItem value="number">رقم</SelectItem>
                <SelectItem value="boolean">منطقي</SelectItem>
                <SelectItem value="array">قائمة</SelectItem>
                <SelectItem value="object">كائن</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>الوصف</Label>
            <Textarea placeholder="وصف الحقل..." value={getConfig('fieldDescription', '')} onChange={(e) => setConfig('fieldDescription', e.target.value)} rows={2} />
          </div>
        </div>
      );
    }

    if (nodeType === 'list-parser') {
      return (
        <div className="space-y-4">
          <div>
            <Label>الفاصل</Label>
            <Input placeholder="," value={getConfig('delimiter', ',')} onChange={(e) => setConfig('delimiter', e.target.value)} />
          </div>
          <div className="flex items-center justify-between">
            <Label>إزالة الفراغات</Label>
            <Switch checked={getConfig('trimWhitespace', true)} onCheckedChange={(v) => setConfig('trimWhitespace', v)} />
          </div>
          <div>
            <Label>الحد الأقصى للعناصر</Label>
            <Input type="number" value={getConfig('maxItems', 100)} onChange={(e) => setConfig('maxItems', parseInt(e.target.value))} />
          </div>
        </div>
      );
    }

    // === Chain Nodes ===
    if (nodeType === 'llm-chain') {
      return (
        <div className="space-y-4">
          <div>
            <Label>اسم السلسلة</Label>
            <Input placeholder="my_llm_chain" value={getConfig('chainName', '')} onChange={(e) => setConfig('chainName', e.target.value)} />
          </div>
          <div className="flex items-center justify-between">
            <Label>تتبع الاستجابة</Label>
            <Switch checked={getConfig('verbose', false)} onCheckedChange={(v) => setConfig('verbose', v)} />
          </div>
        </div>
      );
    }

    if (nodeType === 'conversation-chain') {
      return (
        <div className="space-y-4">
          <div>
            <Label>نوع المحادثة</Label>
            <Select value={getConfig('conversationType', 'chat')} onValueChange={(v) => setConfig('conversationType', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="chat">محادثة</SelectItem>
                <SelectItem value="qa">سؤال وجواب</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center justify-between">
            <Label>حفظ السياق</Label>
            <Switch checked={getConfig('preserveContext', true)} onCheckedChange={(v) => setConfig('preserveContext', v)} />
          </div>
        </div>
      );
    }

    if (nodeType === 'retrieval-qa-chain') {
      return (
        <div className="space-y-4">
          <div>
            <Label>نوع المصدر</Label>
            <Select value={getConfig('sourceType', 'vector')} onValueChange={(v) => setConfig('sourceType', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="vector">Vector Store</SelectItem>
                <SelectItem value="database">قاعدة بيانات</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>عدد النتائج: {getConfig('numDocs', 4)}</Label>
            <Slider value={[getConfig('numDocs', 4)]} onValueChange={([v]) => setConfig('numDocs', v)} min={1} max={10} step={1} />
          </div>
          <div className="flex items-center justify-between">
            <Label>إرجاع المصادر</Label>
            <Switch checked={getConfig('returnSourceDocuments', false)} onCheckedChange={(v) => setConfig('returnSourceDocuments', v)} />
          </div>
        </div>
      );
    }

    if (nodeType === 'sequential-chain') {
      return (
        <div className="space-y-4">
          <div>
            <Label>اسم السلسلة</Label>
            <Input placeholder="sequential_chain" value={getConfig('chainName', '')} onChange={(e) => setConfig('chainName', e.target.value)} />
          </div>
          <div>
            <Label>الخطوات: {getConfig('steps', 3)}</Label>
            <Slider value={[getConfig('steps', 3)]} onValueChange={([v]) => setConfig('steps', v)} min={1} max={10} step={1} />
          </div>
          <div className="flex items-center justify-between">
            <Label>إيقاف عند الخطأ</Label>
            <Switch checked={getConfig('stopOnError', true)} onCheckedChange={(v) => setConfig('stopOnError', v)} />
          </div>
        </div>
      );
    }

    // === Trigger Nodes ===
    if (nodeType === 'webhook-trigger') {
      return (
        <div className="space-y-4">
          <div>
            <Label>مسار Webhook</Label>
            <div className="flex gap-2">
              <span className="bg-gray-100 px-3 py-2 rounded-r-lg text-sm text-gray-600 border border-l-0">/api/webhooks/</span>
              <Input value={getConfig('webhookPath', 'my-webhook')} onChange={(e) => setConfig('webhookPath', e.target.value)} placeholder="my-webhook" className="rounded-l-lg" />
            </div>
          </div>
          <div>
            <Label>الطريقة</Label>
            <Select value={getConfig('method', 'POST')} onValueChange={(v) => setConfig('method', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="GET">GET</SelectItem>
                <SelectItem value="POST">POST</SelectItem>
                <SelectItem value="PUT">PUT</SelectItem>
                <SelectItem value="DELETE">DELETE</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="bg-blue-50 p-3 rounded-lg">
            <p className="text-sm text-blue-700">سيتم استقبال الطلبات على:</p>
            <code className="text-xs bg-blue-100 px-2 py-1 rounded mt-1 block">
              {getConfig('method', 'POST')} /api/webhooks/{getConfig('webhookPath', 'my-webhook')}
            </code>
          </div>
        </div>
      );
    }

    if (nodeType === 'schedule-trigger') {
      return (
        <div className="space-y-4">
          <div>
            <Label>التكرار</Label>
            <Select value={getConfig('schedule', 'hourly')} onValueChange={(v) => setConfig('schedule', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="every-minute">كل دقيقة</SelectItem>
                <SelectItem value="hourly">كل ساعة</SelectItem>
                <SelectItem value="daily">يومياً</SelectItem>
                <SelectItem value="weekly">أسبوعياً</SelectItem>
                <SelectItem value="monthly">شهرياً</SelectItem>
                <SelectItem value="custom">مخصص (Cron)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {getConfig('schedule') === 'custom' && (
            <div>
              <Label>تعبير Cron</Label>
              <Input placeholder="0 * * * *" value={getConfig('cronExpression', '')} onChange={(e) => setConfig('cronExpression', e.target.value)} />
              <p className="text-xs text-gray-500 mt-1">مثال: 0 9 * * 1-5 (كل يوم عمل 9 صباحاً)</p>
            </div>
          )}
          <div>
            <Label>المنطقة الزمنية</Label>
            <Select value={getConfig('timezone', 'Asia/Riyadh')} onValueChange={(v) => setConfig('timezone', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Asia/Riyadh">الرياض</SelectItem>
                <SelectItem value="Asia/Dubai">دبي</SelectItem>
                <SelectItem value="UTC">UTC</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );
    }

    if (nodeType === 'manual-trigger') {
      return (
        <div className="space-y-4">
          <div>
            <Label>اسم المشغل</Label>
            <Input placeholder="manual_trigger" value={getConfig('triggerName', '')} onChange={(e) => setConfig('triggerName', e.target.value)} />
          </div>
          <div>
            <Label>بيانات الإدخال (JSON)</Label>
            <Textarea placeholder='{"key": "value"}' value={getConfig('inputData', '')} onChange={(e) => setConfig('inputData', e.target.value)} rows={4} className="font-mono text-sm" />
          </div>
        </div>
      );
    }

    if (nodeType === 'chat-trigger') {
      return (
        <div className="space-y-4">
          <div>
            <Label>رسالة الترحيب</Label>
            <Textarea placeholder="مرحباً! كيف يمكنني مساعدتك؟" value={getConfig('welcomeMessage', '')} onChange={(e) => setConfig('welcomeMessage', e.target.value)} rows={2} />
          </div>
          <div className="flex items-center justify-between">
            <Label>حفظ المحادثة</Label>
            <Switch checked={getConfig('persistSession', true)} onCheckedChange={(v) => setConfig('persistSession', v)} />
          </div>
        </div>
      );
    }

    // === Logic Nodes ===
    if (nodeType === 'condition') {
      return (
        <div className="space-y-4">
          <div>
            <Label>الشرط</Label>
            <Textarea placeholder="مثال: input.value > 10" value={getConfig('condition', '')} onChange={(e) => setConfig('condition', e.target.value)} rows={3} className="font-mono text-sm" />
            <p className="text-xs text-gray-500 mt-1">استخدم JavaScript للتعبير عن الشرط</p>
          </div>
          <div>
            <Label>اسم المتغير</Label>
            <Input placeholder="input" value={getConfig('inputVariable', 'input')} onChange={(e) => setConfig('inputVariable', e.target.value)} />
          </div>
          <div className="flex gap-2">
            <div className="flex-1 bg-green-50 p-2 rounded-lg text-center">
              <span className="text-green-700 text-sm">صحيح ✓</span>
            </div>
            <div className="flex-1 bg-red-50 p-2 rounded-lg text-center">
              <span className="text-red-700 text-sm">خطأ ✗</span>
            </div>
          </div>
        </div>
      );
    }

    if (nodeType === 'loop') {
      return (
        <div className="space-y-4">
          <div>
            <Label>نوع الحلقة</Label>
            <Select value={getConfig('loopType', 'forEach')} onValueChange={(v) => setConfig('loopType', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="forEach">لكل عنصر</SelectItem>
                <SelectItem value="for">عداد</SelectItem>
                <SelectItem value="while">حالة</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>الحد الأقصى للتكرار</Label>
            <Input type="number" value={getConfig('maxIterations', 100)} onChange={(e) => setConfig('maxIterations', parseInt(e.target.value))} />
          </div>
          <div className="flex items-center justify-between">
            <Label>جمع النتائج</Label>
            <Switch checked={getConfig('collectResults', true)} onCheckedChange={(v) => setConfig('collectResults', v)} />
          </div>
        </div>
      );
    }

    if (nodeType === 'switch') {
      return (
        <div className="space-y-4">
          <div>
            <Label>المتغير للفحص</Label>
            <Input placeholder="input.type" value={getConfig('switchVariable', '')} onChange={(e) => setConfig('switchVariable', e.target.value)} />
          </div>
          <div>
            <Label>الحالات (مفصولة بفاصلة)</Label>
            <Input placeholder="option1, option2, option3" value={getConfig('cases', '')} onChange={(e) => setConfig('cases', e.target.value)} />
          </div>
          <div className="flex items-center justify-between">
            <Label>الافتراضي</Label>
            <Switch checked={getConfig('hasDefault', true)} onCheckedChange={(v) => setConfig('hasDefault', v)} />
          </div>
        </div>
      );
    }

    if (nodeType === 'merge') {
      return (
        <div className="space-y-4">
          <div>
            <Label>نوع الدمج</Label>
            <Select value={getConfig('mergeType', 'all')} onValueChange={(v) => setConfig('mergeType', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">انتظار الكل</SelectItem>
                <SelectItem value="any">أي واحد</SelectItem>
                <SelectItem value="race">أول واحد</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>عدد المدخلات: {getConfig('inputCount', 3)}</Label>
            <Slider value={[getConfig('inputCount', 3)]} onValueChange={([v]) => setConfig('inputCount', v)} min={2} max={10} step={1} />
          </div>
        </div>
      );
    }

    if (nodeType === 'delay') {
      return (
        <div className="space-y-4">
          <div>
            <Label>مدة التأخير (بالملي ثانية): {getConfig('delayMs', 1000)}</Label>
            <Slider value={[getConfig('delayMs', 1000)]} onValueChange={([v]) => setConfig('delayMs', v)} min={100} max={60000} step={100} />
            <p className="text-xs text-gray-500 mt-1">{getConfig('delayMs', 1000)} ms = {(getConfig('delayMs', 1000) / 1000).toFixed(1)} ثانية</p>
          </div>
        </div>
      );
    }

    // === Transform Nodes ===
    if (nodeType === 'json-transform') {
      return (
        <div className="space-y-4">
          <div>
            <Label>قاعدة التحويل (JMESPath)</Label>
            <Textarea placeholder="data.items[*].name" value={getConfig('transformRule', '')} onChange={(e) => setConfig('transformRule', e.target.value)} rows={3} className="font-mono text-sm" />
          </div>
          <div className="flex items-center justify-between">
            <Label>تجميل الناتج</Label>
            <Switch checked={getConfig('prettyPrint', true)} onCheckedChange={(v) => setConfig('prettyPrint', v)} />
          </div>
        </div>
      );
    }

    if (nodeType === 'template') {
      return (
        <div className="space-y-4">
          <div>
            <Label>القالب</Label>
            <Textarea placeholder="مرحباً {{name}}، نتائجك: {{results}}" value={getConfig('templateContent', '')} onChange={(e) => setConfig('templateContent', e.target.value)} rows={4} className="font-mono text-sm" />
            <p className="text-xs text-gray-500 mt-1">استخدم {{variable}} للمتغيرات</p>
          </div>
          <div>
            <Label>صيغة المتغيرات</Label>
            <Select value={getConfig('variableFormat', 'handlebars')} onValueChange={(v) => setConfig('variableFormat', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="handlebars">{{variable}}</SelectItem>
                <SelectItem value="dollar">${variable}</SelectItem>
                <SelectItem value="percent">%variable%</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );
    }

    if (nodeType === 'code-runner') {
      return (
        <div className="space-y-4">
          <div>
            <Label>اللغة</Label>
            <Select value={getConfig('language', 'javascript')} onValueChange={(v) => setConfig('language', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="javascript">JavaScript</SelectItem>
                <SelectItem value="python">Python</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>الكود</Label>
            <Textarea placeholder="// أكتب الكود هنا
return input;" value={getConfig('code', '')} onChange={(e) => setConfig('code', e.target.value)} rows={8} className="font-mono text-sm" />
          </div>
          <div>
            <Label>مهلة التنفيذ (ثانية)</Label>
            <Input type="number" value={getConfig('timeout', 30)} onChange={(e) => setConfig('timeout', parseInt(e.target.value))} />
          </div>
        </div>
      );
    }

    // === Integration Nodes ===
    if (nodeType === 'slack') {
      return (
        <div className="space-y-4">
          <div>
            <Label>Bot Token</Label>
            <Input type="password" placeholder="xoxb-..." value={getConfig('slackToken', '')} onChange={(e) => setConfig('slackToken', e.target.value)} />
          </div>
          <div>
            <Label>القناة</Label>
            <Input placeholder="#general أو C12345678" value={getConfig('channel', '')} onChange={(e) => setConfig('channel', e.target.value)} />
          </div>
          <div>
            <Label>الرسالة</Label>
            <Textarea placeholder="رسالتك هنا..." value={getConfig('message', '')} onChange={(e) => setConfig('message', e.target.value)} rows={3} />
          </div>
        </div>
      );
    }

    if (nodeType === 'discord') {
      return (
        <div className="space-y-4">
          <div>
            <Label>Webhook URL</Label>
            <Input type="password" placeholder="https://discord.com/api/webhooks/..." value={getConfig('discordWebhook', '')} onChange={(e) => setConfig('discordWebhook', e.target.value)} />
          </div>
          <div>
            <Label>اسم البوت</Label>
            <Input placeholder="NEXUS Bot" value={getConfig('botName', 'NEXUS Bot')} onChange={(e) => setConfig('botName', e.target.value)} />
          </div>
          <div>
            <Label>الرسالة</Label>
            <Textarea placeholder="رسالتك هنا..." value={getConfig('message', '')} onChange={(e) => setConfig('message', e.target.value)} rows={3} />
          </div>
        </div>
      );
    }

    if (nodeType === 'email') {
      return (
        <div className="space-y-4">
          <div>
            <Label>SMTP Host</Label>
            <Input placeholder="smtp.gmail.com" value={getConfig('smtpHost', '')} onChange={(e) => setConfig('smtpHost', e.target.value)} />
          </div>
          <div>
            <Label>SMTP Port</Label>
            <Input type="number" placeholder="587" value={getConfig('smtpPort', 587)} onChange={(e) => setConfig('smtpPort', parseInt(e.target.value))} />
          </div>
          <div>
            <Label>البريد الإلكتروني</Label>
            <Input type="email" placeholder="your@email.com" value={getConfig('emailFrom', '')} onChange={(e) => setConfig('emailFrom', e.target.value)} />
          </div>
          <div>
            <Label>كلمة المرور</Label>
            <Input type="password" value={getConfig('emailPassword', '')} onChange={(e) => setConfig('emailPassword', e.target.value)} />
          </div>
          <div>
            <Label>المستلم</Label>
            <Input type="email" placeholder="recipient@email.com" value={getConfig('emailTo', '')} onChange={(e) => setConfig('emailTo', e.target.value)} />
          </div>
          <div>
            <Label>الموضوع</Label>
            <Input placeholder="موضوع الرسالة" value={getConfig('emailSubject', '')} onChange={(e) => setConfig('emailSubject', e.target.value)} />
          </div>
          <div>
            <Label>المحتوى</Label>
            <Textarea placeholder="محتوى الرسالة..." value={getConfig('emailBody', '')} onChange={(e) => setConfig('emailBody', e.target.value)} rows={4} />
          </div>
        </div>
      );
    }

    if (nodeType === 'google-sheets') {
      return (
        <div className="space-y-4">
          <div>
            <Label>معرف جدول البيانات</Label>
            <Input placeholder="1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms" value={getConfig('spreadsheetId', '')} onChange={(e) => setConfig('spreadsheetId', e.target.value)} />
          </div>
          <div>
            <Label>اسم الورقة</Label>
            <Input placeholder="Sheet1" value={getConfig('sheetName', 'Sheet1')} onChange={(e) => setConfig('sheetName', e.target.value)} />
          </div>
          <div>
            <Label>العملية</Label>
            <Select value={getConfig('operation', 'read')} onValueChange={(v) => setConfig('operation', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="read">قراءة</SelectItem>
                <SelectItem value="append">إضافة</SelectItem>
                <SelectItem value="update">تحديث</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>نطاق البيانات</Label>
            <Input placeholder="A1:D10" value={getConfig('range', '')} onChange={(e) => setConfig('range', e.target.value)} />
          </div>
        </div>
      );
    }

    if (nodeType === 'notion') {
      return (
        <div className="space-y-4">
          <div>
            <Label>API Key</Label>
            <Input type="password" value={getConfig('notionApiKey', '')} onChange={(e) => setConfig('notionApiKey', e.target.value)} />
          </div>
          <div>
            <Label>معرف قاعدة البيانات</Label>
            <Input placeholder="abc123def456" value={getConfig('databaseId', '')} onChange={(e) => setConfig('databaseId', e.target.value)} />
          </div>
          <div>
            <Label>العملية</Label>
            <Select value={getConfig('operation', 'query')} onValueChange={(v) => setConfig('operation', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="query">استعلام</SelectItem>
                <SelectItem value="create">إنشاء صف</SelectItem>
                <SelectItem value="update">تحديث صف</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );
    }

    if (nodeType === 'github') {
      return (
        <div className="space-y-4">
          <div>
            <Label>Personal Access Token</Label>
            <Input type="password" value={getConfig('githubToken', '')} onChange={(e) => setConfig('githubToken', e.target.value)} />
          </div>
          <div>
            <Label>المستودع</Label>
            <Input placeholder="owner/repo" value={getConfig('repo', '')} onChange={(e) => setConfig('repo', e.target.value)} />
          </div>
          <div>
            <Label>العملية</Label>
            <Select value={getConfig('operation', 'createIssue')} onValueChange={(v) => setConfig('operation', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="createIssue">إنشاء Issue</SelectItem>
                <SelectItem value="createPR">إنشاء Pull Request</SelectItem>
                <SelectItem value="getContents">قراءة ملف</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );
    }

    // Default for unknown nodes
    return (
      <div className="space-y-4">
        <div className="bg-yellow-50 p-3 rounded-lg">
          <p className="text-yellow-700 text-sm">هذه العقدة تحتاج إلى إعدادات مخصصة</p>
        </div>
        <div>
          <Label>اسم العقدة</Label>
          <Input placeholder="اسم مخصص" value={getConfig('customName', '')} onChange={(e) => setConfig('customName', e.target.value)} />
        </div>
        <div>
          <Label>ملاحظات</Label>
          <Textarea placeholder="أضف ملاحظاتك هنا..." value={getConfig('notes', '')} onChange={(e) => setConfig('notes', e.target.value)} rows={3} />
        </div>
      </div>
    );
  };

  return (
    <div className="w-80 bg-white border-r border-gray-200 h-full flex flex-col">
      {/* Header */}
      <div className="p-3 border-b border-gray-200 flex items-center justify-between bg-gray-50">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: definition.color }} />
          <span className="font-bold text-gray-800">{definition.label}</span>
        </div>
        <button onClick={handleClose} className="p-1 hover:bg-gray-200 rounded">
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
        <TabsList className="grid w-full grid-cols-2 m-2">
          <TabsTrigger value="settings">
            <Settings className="w-4 h-4 ml-1" />
            إعدادات
          </TabsTrigger>
          <TabsTrigger value="info">
            <FileText className="w-4 h-4 ml-1" />
            معلومات
          </TabsTrigger>
        </TabsList>

        <TabsContent value="settings" className="flex-1 overflow-y-auto p-4">
          {renderConfigFields()}
        </TabsContent>

        <TabsContent value="info" className="flex-1 overflow-y-auto p-4">
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-1">الوصف</h4>
              <p className="text-sm text-gray-600">{definition.description}</p>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-1">التصنيف</h4>
              <p className="text-sm text-gray-600">{definition.category}</p>
            </div>
            <div className="flex gap-4">
              <div className="flex-1">
                <h4 className="text-sm font-medium text-gray-700 mb-1">المدخلات</h4>
                <div className="flex items-center gap-1">
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-medium">{definition.inputs}</span>
                  <span className="text-sm text-gray-500">منفذ</span>
                </div>
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-medium text-gray-700 mb-1">المخرجات</h4>
                <div className="flex items-center gap-1">
                  <span className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-sm font-medium">{definition.outputs}</span>
                  <span className="text-sm text-gray-500">منفذ</span>
                </div>
              </div>
            </div>
            <div className="mt-4 p-3 bg-gray-50 rounded-lg">
              <h4 className="text-sm font-medium text-gray-700 mb-2">المدخلات والمخرجات</h4>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-right py-1 text-gray-600">النوع</th>
                    <th className="text-right py-1 text-gray-600">الاسم</th>
                    <th className="text-right py-1 text-gray-600">الوصف</th>
                  </tr>
                </thead>
                <tbody>
                  {Array.from({ length: definition.inputs }).map((_, i) => (
                    <tr key={`in-${i}`} className="border-b border-gray-100">
                      <td className="py-1"><span className="text-blue-600">→ مدخل</span></td>
                      <td className="py-1">input-{i + 1}</td>
                      <td className="py-1 text-gray-500">بيانات الإدخال</td>
                    </tr>
                  ))}
                  {Array.from({ length: definition.outputs }).map((_, i) => (
                    <tr key={`out-${i}`}>
                      <td className="py-1"><span className="text-green-600">← مخرج</span></td>
                      <td className="py-1">output-{i + 1}</td>
                      <td className="py-1 text-gray-500">بيانات الإخراج</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* Actions */}
      <div className="p-3 border-t border-gray-200">
        <Button variant="destructive" className="w-full" onClick={() => removeNode(node.id)}>
          حذف العقدة
        </Button>
      </div>
    </div>
  );
}
