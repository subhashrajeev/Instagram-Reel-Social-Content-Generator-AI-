'use client';

import { Film, Camera } from 'lucide-react';
import { StoryboardFrame } from '@/types';

interface StoryboardProps {
  frames: StoryboardFrame[];
}

export function Storyboard({ frames }: StoryboardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center gap-2 mb-6">
        <Film className="w-6 h-6 text-blue-600" />
        <h3 className="text-xl font-semibold text-gray-800">Storyboard</h3>
        <span className="text-sm text-gray-500">({frames.length} frames)</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {frames.map((frame, index) => (
          <div
            key={index}
            className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
          >
            {/* Frame Header */}
            <div className="bg-gray-900 text-white p-3">
              <div className="flex items-center justify-between">
                <span className="font-semibold">Frame {frame.frameNumber}</span>
                <span className="text-sm text-gray-300">{frame.timestamp}</span>
              </div>
            </div>

            {/* Frame Visual Placeholder */}
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 p-8 flex items-center justify-center min-h-[200px]">
              <div className="text-center">
                <Camera className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600 font-medium">
                  {frame.cameraAngle || 'Standard Shot'}
                </p>
              </div>
            </div>

            {/* Frame Details */}
            <div className="p-4 space-y-3">
              <div>
                <h4 className="text-sm font-semibold text-gray-700 mb-1">Description</h4>
                <p className="text-sm text-gray-600">{frame.description}</p>
              </div>

              {frame.visualElements && frame.visualElements.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">Visual Elements</h4>
                  <div className="flex flex-wrap gap-1">
                    {frame.visualElements.map((element, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs"
                      >
                        {element}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {frame.notes && (
                <div className="pt-2 border-t border-gray-200">
                  <p className="text-xs text-gray-500 italic">{frame.notes}</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
