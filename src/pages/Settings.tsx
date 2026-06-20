import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useCarbonStore } from '../store/carbonStore';
import { useUserStore } from '../store/userStore';
import { useChallengeStore } from '../store/challengeStore';
import { useActivityStore } from '../store/activityStore';
import { ShieldAlert, Trash2, RefreshCw } from 'lucide-react';

export const Settings = () => {
  const navigate = useNavigate();
  const { resetAssessment } = useCarbonStore();
  const { resetProgress, deleteAccount } = useUserStore();
  const { resetChallenges } = useChallengeStore();
  const { activities } = useActivityStore(); // accessing store to clear if needed
  
  const [modalType, setModalType] = useState<'assessment' | 'progress' | 'challenges' | 'account' | null>(null);

  const handleConfirmReset = () => {
    if (modalType === 'assessment') {
      resetAssessment();
    } else if (modalType === 'progress') {
      resetProgress();
    } else if (modalType === 'challenges') {
      resetChallenges();
    } else if (modalType === 'account') {
      resetAssessment();
      resetChallenges();
      deleteAccount();
      // Clear activity store locally
      localStorage.removeItem('ecoquest-activities');
      navigate('/auth');
    }
    setModalType(null);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 py-6">
      <div>
        <h1 className="text-3xl font-display font-bold text-white mb-2">Settings</h1>
        <p className="text-slate-400">Manage your profile, data, and platform configuration.</p>
      </div>

      <Card className="divide-y divide-surface-border p-0">
        <div className="p-6 flex justify-between items-center">
          <div>
            <h3 className="text-lg font-semibold text-white">Reset Carbon Assessment</h3>
            <p className="text-sm text-slate-400">Clear all questions answered and reset your baseline carbon footprint.</p>
          </div>
          <Button variant="outline" onClick={() => setModalType('assessment')}>Reset</Button>
        </div>

        <div className="p-6 flex justify-between items-center">
          <div>
            <h3 className="text-lg font-semibold text-white">Reset Progress (XP & Level)</h3>
            <p className="text-sm text-slate-400">Reset your accumulated XP, streak count, and levels back to level 1.</p>
          </div>
          <Button variant="outline" onClick={() => setModalType('progress')}>Reset</Button>
        </div>

        <div className="p-6 flex justify-between items-center">
          <div>
            <h3 className="text-lg font-semibold text-white">Reset Daily Challenges</h3>
            <p className="text-sm text-slate-400">Clear completed challenge stats and reset today's challenge pool.</p>
          </div>
          <Button variant="outline" onClick={() => setModalType('challenges')}>Reset</Button>
        </div>

        <div className="p-6 flex justify-between items-center bg-red-500/5">
          <div>
            <h3 className="text-lg font-semibold text-red-400">Delete Account</h3>
            <p className="text-sm text-slate-400">Permanently delete your profile and erase all local browser storage data.</p>
          </div>
          <Button variant="secondary" className="bg-red-500/10 border-red-500/30 text-red-400 hover:bg-red-500/20" onClick={() => setModalType('account')}>Delete Account</Button>
        </div>
      </Card>

      {/* Confirmation Modal */}
      {modalType && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
          <Card className="max-w-md w-full border border-surface-border p-6 space-y-6">
            <div className="flex gap-4 items-start">
              <div className="p-3 bg-red-500/10 text-red-500 rounded-full">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Are you absolutely sure?</h3>
                <p className="text-sm text-slate-400 mt-1">
                  {modalType === 'assessment' && 'This will delete your carbon assessment baseline. You will need to take the assessment again.'}
                  {modalType === 'progress' && 'This will permanently reset your streak and level XP back to 0.'}
                  {modalType === 'challenges' && 'This will reset your completed challenge list and total carbon savings to 0.'}
                  {modalType === 'account' && 'This will wipe all data from your local storage and log you out. This action is irreversible.'}
                </p>
              </div>
            </div>

            <div className="flex gap-3 justify-end pt-4 border-t border-surface-border">
              <Button variant="outline" onClick={() => setModalType(null)}>Cancel</Button>
              <Button className="bg-red-500 hover:bg-red-600 text-white" onClick={handleConfirmReset}>
                Confirm Reset
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};
