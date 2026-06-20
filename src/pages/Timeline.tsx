import { Card } from '../components/ui/Card';
import { useActivityStore } from '../store/activityStore';
import { Calendar, CheckCircle, Award, Star } from 'lucide-react';

export const Timeline = () => {
  const { activities } = useActivityStore();

  const getEventStyles = (type: string) => {
    switch (type) {
      case 'assessment_completed':
        return { bg: 'bg-eco-500/10 text-eco-400 border-eco-500/20', line: 'border-eco-500/20' };
      case 'badge_earned':
        return { bg: 'bg-amber-500/10 text-amber-400 border-amber-500/20', line: 'border-amber-500/20' };
      case 'level_up':
        return { bg: 'bg-purple-500/10 text-purple-400 border-purple-500/20', line: 'border-purple-500/20' };
      default:
        return { bg: 'bg-sky-500/10 text-sky-400 border-sky-500/20', line: 'border-sky-500/20' };
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 py-6">
      <div>
        <h1 className="text-3xl font-display font-bold text-white mb-2">Carbon Journey Timeline</h1>
        <p className="text-slate-400">Chronological history of your environmental impact milestones and habits changes.</p>
      </div>

      <Card className="relative p-8 overflow-hidden min-h-[400px]">
        {activities.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-center text-slate-500">
            <Calendar className="w-12 h-12 mb-4 opacity-50" />
            <p>Your journey is just beginning.</p>
            <p className="text-sm mt-1">Complete your carbon assessment to log your first milestone!</p>
          </div>
        ) : (
          <div className="relative border-l-2 border-slate-800 ml-4 space-y-8">
            {activities.map((event) => {
              const styles = getEventStyles(event.type);
              return (
                <div key={event.id} className="relative pl-8 group">
                  {/* Icon Node */}
                  <div className={`absolute -left-[17px] top-1.5 w-8 h-8 rounded-full border flex items-center justify-center text-lg ${styles.bg}`}>
                    {event.icon}
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="text-base font-bold text-white group-hover:text-eco-400 transition-colors">
                        {event.title}
                      </h3>
                      <span className="text-xs text-slate-500 font-mono">
                        {new Date(event.timestamp).toLocaleDateString(undefined, { 
                          month: 'short', 
                          day: 'numeric', 
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>
                    <p className="text-sm text-slate-400">{event.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
};
