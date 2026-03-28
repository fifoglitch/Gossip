import { useAuth } from '@/hooks/useAuth';
import AuthScreen from '@/components/AuthScreen';
import Feed from '@/components/Feed';

export default function Index() {
  const { user, loading, hasProfile } = useAuth();

  if (loading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-background">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user || !hasProfile) return <AuthScreen />;
  return <Feed />;
}
