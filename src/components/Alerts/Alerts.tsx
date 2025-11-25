import React from 'react';
import { Bell, CheckCircle, Clock } from 'lucide-react';

interface Alert {
  id: string;
  message: string;
  timestamp: string;
  type: 'success' | 'info' | 'warning';
  read: boolean;
}

interface AlertsProps {
  alerts: Alert[];
  onMarkAsRead: (id: string) => void;
  onClearAll: () => void;
}

export const Alerts: React.FC<AlertsProps> = ({ alerts, onMarkAsRead, onClearAll }) => {
  const unreadCount = alerts.filter(alert => !alert.read).length;

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 md:mb-8">
        <div className="flex items-center gap-3">
          <h1 className="text-xl md:text-2xl font-semibold text-gray-900">Alerts</h1>
          {unreadCount > 0 && (
            <span className="px-2.5 py-1 bg-blue-100 text-blue-700 text-xs sm:text-sm font-medium rounded-full">
              {unreadCount} new
            </span>
          )}
        </div>
        {alerts.length > 0 && (
          <button
            onClick={onClearAll}
            className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
          >
            Clear all
          </button>
        )}
      </div>

      {alerts.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
          <Bell className="mx-auto text-gray-400 mb-3" size={48} />
          <p className="text-gray-600 mb-2">No alerts yet</p>
          <p className="text-sm text-gray-500">
            You'll see notifications here when surveys are created or updated
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              onClick={() => onMarkAsRead(alert.id)}
              className={`bg-white border rounded-lg p-4 transition-all cursor-pointer ${
                alert.read
                  ? 'border-gray-200 hover:border-gray-300'
                  : 'border-blue-200 bg-blue-50 hover:bg-blue-100'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`mt-0.5 ${alert.read ? 'text-gray-400' : 'text-blue-600'}`}>
                  {alert.type === 'success' ? (
                    <CheckCircle size={20} />
                  ) : (
                    <Bell size={20} />
                  )}
                </div>
                
                <div className="flex-1">
                  <p className={`text-sm ${alert.read ? 'text-gray-600' : 'text-gray-900 font-medium'}`}>
                    {alert.message}
                  </p>
                  <div className="flex items-center gap-1.5 mt-1">
                    <Clock size={14} className="text-gray-400" />
                    <span className="text-xs text-gray-500">{alert.timestamp}</span>
                  </div>
                </div>

                {!alert.read && (
                  <div className="w-2 h-2 rounded-full bg-blue-600 mt-2"></div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};