import React from 'react';
import { Poll } from '../types';
import { BarChart3 } from 'lucide-react';

interface PollComponentProps {
  poll: Poll;
  onVote: (pollId: string, optionId: string) => void;
}

export const PollComponent: React.FC<PollComponentProps> = ({ poll, onVote }) => {
  const totalVotes = poll.options.reduce((sum, option) => sum + option.votes.length, 0);

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        <BarChart3 size={16} className="text-purple-600" />
        <h4 className="font-medium text-gray-900">{poll.question}</h4>
      </div>
      
      <div className="space-y-2">
        {poll.options.map((option) => {
          const percentage = totalVotes > 0 ? (option.votes.length / totalVotes) * 100 : 0;
          
          return (
            <div key={option.id}>
              <button
                onClick={() => onVote(poll.id, option.id)}
                className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors relative overflow-hidden"
              >
                <div className="flex justify-between items-center relative z-10">
                  <span className="text-sm font-medium text-gray-900">{option.text}</span>
                  <span className="text-xs text-gray-600">{option.votes.length} votes</span>
                </div>
                
                {totalVotes > 0 && (
                  <div 
                    className="absolute inset-0 bg-purple-100 opacity-60 transition-all duration-300"
                    style={{ width: `${percentage}%` }}
                  />
                )}
              </button>
              
              {percentage > 0 && (
                <div className="text-xs text-purple-600 mt-1 ml-2">
                  {percentage.toFixed(1)}%
                </div>
              )}
            </div>
          );
        })}
      </div>
      
      <div className="mt-3 pt-3 border-t border-gray-100">
        <p className="text-xs text-gray-500">{totalVotes} total votes</p>
      </div>
    </div>
  );
};