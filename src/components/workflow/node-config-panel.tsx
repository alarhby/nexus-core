'use client';

import { useState } from 'react';
import { X, Settings, FileText } from 'lucide-react';
import { useWorkflowStore } from '@/stores/workflow-store';
import { getNodeDefinition } from './node-definitions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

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

  const renderConfigFields = () => {
    switch (node.type) {
      case 'llm-provider':
        return (
          <div className="space-y-4">
            <div>
              <Label>المزود</Label>
              <Select 
                value={(node.data as any).provider || 'openai'} 
                onValueChange={(v) => updateNode(node.id, { ...node.data, provider: v } as any)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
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
              <Input 
                type="password" 
                placeholder="sk-..."
                value={(node.data as any).apiKey || ''}
                onChange={(e) => updateNode(node.id, { ...node.data, apiKey: e.target.value } as any)}
              />
            </div>

            <div>
              <Label>النموذج</Label>
              <Select 
                value={(node.data as any).model || 'gpt-4'}
                onValueChange={(v) => updateNode(node.id, { ...node.data, model: v } as any)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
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
              <Label>الحرارة (Temperature): {(node.data as any).temperature || 0.7}</Label>
              <Slider
                value={[(node.data as any).temperature || 0.7]}
                onValueChange={([v]) => updateNode(node.id, { ...node.data, temperature: v } as any)}
                min={0}
                max={2}
                step={0.1}
              />
            </div>

            <div>
              <Label>الحد الأقصى للرموز</Label>
              <Input 
                type="number"
                value={(node.data as any).maxTokens || 2000}
                onChange={(e) => updateNode(node.id, { ...node.data, maxTokens: parseInt(e.target.value) } as any)}
              />
            </div>
          </div>
        );

      case 'prompt-template':
        return (
          <div className="space-y-4">
            <div>
              <Label>القالب</Label>
              <Textarea
                placeholder="أدخل القالب مع المتغيرات بين {}"
                value={(node.data as any).template || ''}
                onChange={(e) => updateNode(node.id, { ...node.data, template: e.target.value } as any)}
                rows={5}
                className="font-mono text-sm"
              />
              <p className="text-xs text-gray-500 mt-1">
                استخدم {'{variable}'} للمتغيرات
              </p>
            </div>
          </div>
        );

      case 'vector-store':
        return (
          <div className="space-y-4">
            <div>
              <Label>المزود</Label>
              <Select 
                value={(node.data as any).provider || 'memory'}
                onValueChange={(v) => updateNode(node.id, { ...node.data, provider: v } as any)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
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

            {(node.data as any).provider !== 'memory' && (
              <>
                <div>
                  <Label>اسم الفهرس</Label>
                  <Input 
                    placeholder="my-index"
                    value={(node.data as any).indexName || ''}
                    onChange={(e) => updateNode(node.id, { ...node.data, indexName: e.target.value } as any)}
                  />
                </div>
                <div>
                  <Label>المساحة (Namespace)</Label>
                  <Input 
                    placeholder="default"
                    value={(node.data as any).namespace || ''}
                    onChange={(e) => updateNode(node.id, { ...node.data, namespace: e.target.value } as any)}
                  />
                </div>
              </>
            )}
          </div>
        );

      case 'document-loader':
        return (
          <div className="space-y-4">
            <div>
              <Label>نوع المستند</Label>
              <Select 
                value={(node.data as any).loaderType || 'pdf'}
                onValueChange={(v) => updateNode(node.id, { ...node.data, loaderType: v } as any)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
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

            {(node.data as any).loaderType === 'web' && (
              <div>
                <Label>رابط الصفحة</Label>
                <Input 
                  placeholder="https://..."
                  value={(node.data as any).source || ''}
                  onChange={(e) => updateNode(node.id, { ...node.data, source: e.target.value } as any)}
                />
              </div>
            )}
          </div>
        );

      case 'text-splitter':
        return (
          <div className="space-y-4">
            <div>
              <Label>نوع التقسيم</Label>
              <Select 
                value={(node.data as any).splitterType || 'recursive'}
                onValueChange={(v) => updateNode(node.id, { ...node.data, splitterType: v } as any)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recursive">تقسيم تكراري</SelectItem>
                  <SelectItem value="token">حسب الرموز</SelectItem>
                  <SelectItem value="code">كود</SelectItem>
                  <SelectItem value="markdown">Markdown</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>حجم الجزء: {(node.data as any).chunkSize || 1000}</Label>
              <Slider
                value={[(node.data as any).chunkSize || 1000]}
                onValueChange={([v]) => updateNode(node.id, { ...node.data, chunkSize: v } as any)}
                min={100}
                max={4000}
                step={100}
              />
            </div>

            <div>
              <Label>التداخل: {(node.data as any).chunkOverlap || 200}</Label>
              <Slider
                value={[(node.data as any).chunkOverlap || 200]}
                onValueChange={([v]) => updateNode(node.id, { ...node.data, chunkOverlap: v } as any)}
                min={0}
                max={500}
                step={50}
              />
            </div>
          </div>
        );

      case 'webhook-trigger':
        return (
          <div className="space-y-4">
            <div>
              <Label>مسار Webhook</Label>
              <div className="flex gap-2">
                <span className="bg-gray-100 px-3 py-2 rounded-r-lg text-sm text-gray-600 border border-l-0">
                  /api/webhooks/
                </span>
                <Input 
                  value={(node.data as any).webhookPath || ''}
                  onChange={(e) => updateNode(node.id, { ...node.data, webhookPath: e.target.value } as any)}
                  placeholder="my-webhook"
                  className="rounded-l-lg"
                />
              </div>
            </div>
            <div className="bg-blue-50 p-3 rounded-lg">
              <p className="text-sm text-blue-700">
                سيتم استقبال الطلبات على:
              </p>
              <code className="text-xs bg-blue-100 px-2 py-1 rounded mt-1 block">
                POST /api/webhooks/{(node.data as any).webhookPath || 'my-webhook'}
              </code>
            </div>
          </div>
        );

      case 'schedule-trigger':
        return (
          <div className="space-y-4">
            <div>
              <Label>التكرار</Label>
              <Select 
                value={(node.data as any).schedule || 'hourly'}
                onValueChange={(v) => updateNode(node.id, { ...node.data, schedule: v } as any)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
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
            {(node.data as any).schedule === 'custom' && (
              <div>
                <Label>تعبير Cron</Label>
                <Input 
                  placeholder="0 * * * *"
                  value={(node.data as any).cronExpression || ''}
                  onChange={(e) => updateNode(node.id, { ...node.data, cronExpression: e.target.value } as any)}
                />
              </div>
            )}
          </div>
        );

      case 'delay':
        return (
          <div className="space-y-4">
            <div>
              <Label>مدة التأخير (بالملي ثانية): {(node.data as any).delayMs || 1000}</Label>
              <Slider
                value={[(node.data as any).delayMs || 1000]}
                onValueChange={([v]) => updateNode(node.id, { ...node.data, delayMs: v } as any)}
                min={100}
                max={60000}
                step={100}
              />
              <p className="text-xs text-gray-500 mt-1">
                {(node.data as any).delayMs || 1000} ms = {((node.data as any).delayMs || 1000) / 1000} ثانية
              </p>
            </div>
          </div>
        );

      case 'condition':
        return (
          <div className="space-y-4">
            <div>
              <Label>الشرط</Label>
              <Textarea
                placeholder="مثال: input.value > 10"
                value={(node.data as any).condition || ''}
                onChange={(e) => updateNode(node.id, { ...node.data, condition: e.target.value } as any)}
                rows={3}
                className="font-mono text-sm"
              />
              <p className="text-xs text-gray-500 mt-1">
                استخدم JavaScript للتعبير عن الشرط
              </p>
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

      default:
        return (
          <div className="text-center p-4">
            <p className="text-gray-500 text-sm">
              لا توجد إعدادات لهذه العقدة
            </p>
          </div>
        );
    }
  };

  return (
    <div className="w-80 bg-white border-r border-gray-200 h-full flex flex-col">
      {/* Header */}
      <div className="p-3 border-b border-gray-200 flex items-center justify-between bg-gray-50">
        <div className="flex items-center gap-2">
          <div 
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: definition.color }}
          />
          <span className="font-bold text-gray-800">{definition.label}</span>
        </div>
        <button 
          onClick={handleClose}
          className="p-1 hover:bg-gray-200 rounded"
        >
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
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-1">المدخلات</h4>
              <p className="text-sm text-gray-600">{definition.inputs}</p>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-1">المخرجات</h4>
              <p className="text-sm text-gray-600">{definition.outputs}</p>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* Actions */}
      <div className="p-3 border-t border-gray-200">
        <Button
          variant="destructive"
          className="w-full"
          onClick={() => {
            removeNode(node.id);
          }}
        >
          حذف العقدة
        </Button>
      </div>
    </div>
  );
}
