'use client';

import { useState, DragEvent } from 'react';
import { 
  Brain, Database, MemoryStick, Wrench, Braces, Link, 
  Zap, GitFork, Shuffle, Plug, ChevronDown, ChevronRight,
  Search
} from 'lucide-react';
import { nodeDefinitions, categories, getNodesByCategory } from './node-definitions';

// Icon mapping for categories
const categoryIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Brain, Database, MemoryStick, Wrench, Braces, Link, Zap, GitFork, Shuffle, Plug
};

export default function NodePalette() {
  const [expandedCategories, setExpandedCategories] = useState<string[]>(['ai', 'triggers']);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories(prev => 
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const onDragStart = (event: DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  const filteredDefinitions = searchQuery
    ? nodeDefinitions.filter(node => 
        node.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
        node.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : null;

  return (
    <div className="w-64 bg-gray-50 border-l border-gray-200 h-full overflow-hidden flex flex-col">
      {/* Header */}
      <div className="p-3 border-b border-gray-200 bg-white">
        <h2 className="font-bold text-gray-800 mb-2">العقد</h2>
        <div className="relative">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="بحث..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pr-9 pl-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* Nodes List */}
      <div className="flex-1 overflow-y-auto p-2">
        {searchQuery && filteredDefinitions ? (
          // Search Results
          <div className="space-y-1">
            {filteredDefinitions.map((node) => {
              const category = categories.find(c => c.id === node.category);
              const Icon = categoryIconMap[category?.icon || ''] || Brain;
              
              return (
                <div
                  key={node.type}
                  draggable
                  onDragStart={(e) => onDragStart(e, node.type)}
                  className="flex items-center gap-2 p-2 bg-white rounded-lg border border-gray-200 cursor-grab hover:border-indigo-400 hover:shadow-sm transition-all"
                >
                  <div 
                    className="p-1.5 rounded-md"
                    style={{ backgroundColor: `${node.color}20` }}
                  >
                    <Icon className="w-4 h-4" style={{ color: node.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">
                      {node.label}
                    </p>
                    <p className="text-xs text-gray-500 truncate">
                      {node.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          // Categories
          <div className="space-y-1">
            {categories.map((category) => {
              const Icon = categoryIconMap[category.icon] || Brain;
              const isExpanded = expandedCategories.includes(category.id);
              const nodes = getNodesByCategory(category.id);

              return (
                <div key={category.id}>
                  {/* Category Header */}
                  <button
                    onClick={() => toggleCategory(category.id)}
                    className="w-full flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4 text-gray-500" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-gray-500" />
                    )}
                    <div 
                      className="p-1 rounded"
                      style={{ backgroundColor: `${category.color}20` }}
                    >
                      <Icon className="w-4 h-4" style={{ color: category.color }} />
                    </div>
                    <span className="font-medium text-sm text-gray-700">
                      {category.label}
                    </span>
                    <span className="mr-auto text-xs text-gray-400">
                      {nodes.length}
                    </span>
                  </button>

                  {/* Category Nodes */}
                  {isExpanded && (
                    <div className="mr-4 space-y-1 mt-1">
                      {nodes.map((node) => {
                        return (
                          <div
                            key={node.type}
                            draggable
                            onDragStart={(e) => onDragStart(e, node.type)}
                            className="flex items-center gap-2 p-2 bg-white rounded-lg border border-gray-200 cursor-grab hover:border-indigo-400 hover:shadow-sm transition-all"
                          >
                            <div 
                              className="w-2 h-2 rounded-full"
                              style={{ backgroundColor: node.color }}
                            />
                            <span className="text-sm text-gray-700">
                              {node.label}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-3 border-t border-gray-200 bg-white">
        <p className="text-xs text-gray-500 text-center">
          اسحب العقد إلى منطقة العمل
        </p>
      </div>
    </div>
  );
}
