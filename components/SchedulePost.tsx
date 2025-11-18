'use client';

import { useState } from 'react';
import { Calendar, Clock, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';

interface SchedulePostProps {
  onSchedule: (dateTime: string) => void;
}

export function SchedulePost({ onSchedule }: SchedulePostProps) {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [isScheduled, setIsScheduled] = useState(false);

  const handleSchedule = () => {
    if (!selectedDate || !selectedTime) {
      alert('Please select both date and time');
      return;
    }

    const dateTime = `${selectedDate}T${selectedTime}`;
    const scheduledDate = new Date(dateTime);

    if (scheduledDate < new Date()) {
      alert('Please select a future date and time');
      return;
    }

    onSchedule(dateTime);
    setIsScheduled(true);

    setTimeout(() => {
      setIsScheduled(false);
    }, 3000);
  };

  const minDate = format(new Date(), 'yyyy-MM-dd');
  const minTime = format(new Date(), 'HH:mm');

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center gap-2 mb-4">
        <Calendar className="w-5 h-5 text-blue-600" />
        <h3 className="text-lg font-semibold text-gray-800">Schedule Post</h3>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4 flex gap-3">
        <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
        <div className="text-sm text-yellow-800">
          <p className="font-medium mb-1">Scheduling Feature (Demo)</p>
          <p>
            This is a stub implementation. In production, this would integrate with
            Instagram&apos;s API or a scheduling service like Buffer or Hootsuite.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Date
          </label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            min={minDate}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Time
          </label>
          <input
            type="time"
            value={selectedTime}
            onChange={(e) => setSelectedTime(e.target.value)}
            min={selectedDate === minDate ? minTime : undefined}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {selectedDate && selectedTime && (
          <div className="p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              <span className="font-medium">Scheduled for:</span>{' '}
              {format(new Date(`${selectedDate}T${selectedTime}`), 'MMMM d, yyyy \'at\' h:mm a')}
            </p>
          </div>
        )}

        <button
          onClick={handleSchedule}
          disabled={!selectedDate || !selectedTime}
          className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2 font-medium"
        >
          <Clock className="w-5 h-5" />
          {isScheduled ? 'Scheduled!' : 'Schedule Post'}
        </button>

        {isScheduled && (
          <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-sm text-green-800 text-center font-medium">
              Post scheduled successfully! (Demo mode - not actually posted)
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
