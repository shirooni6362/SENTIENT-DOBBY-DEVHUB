import { Twitter, Send, Share2, Copy, Check } from 'lucide-react';
import { useState } from 'react';

export default function SocialShare({ project }) {
  const [copied, setCopied] = useState(false);
  
  const shareUrl = window.location.href;
  const shareText = `Check out ${project.name} by ${project.creator} on Dobby DevHub!`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const shareOnTwitter = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
    window.open(url, '_blank', 'width=550,height=420');
  };

  const shareOnTelegram = () => {
    const url = `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`;
    window.open(url, '_blank');
  };

  const nativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: project.name,
          text: shareText,
          url: shareUrl,
        });
      } catch (err) {
        console.log('Share cancelled or failed:', err);
      }
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-lg font-bold text-secondary-900 mb-4">
        Share this Project
      </h3>
      
      <div className="flex flex-wrap gap-3">
        {/* Twitter */}
        <button
          onClick={shareOnTwitter}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          <Twitter className="w-4 h-4" />
          <span className="text-sm font-medium">Twitter</span>
        </button>

        {/* Telegram */}
        <button
          onClick={shareOnTelegram}
          className="flex items-center space-x-2 px-4 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors"
        >
          <Send className="w-4 h-4" />
          <span className="text-sm font-medium">Telegram</span>
        </button>

        {/* Native Share (Mobile) */}
        {navigator.share && (
          <button
            onClick={nativeShare}
            className="flex items-center space-x-2 px-4 py-2 bg-secondary-700 text-white rounded-lg hover:bg-secondary-800 transition-colors"
          >
            <Share2 className="w-4 h-4" />
            <span className="text-sm font-medium">Share</span>
          </button>
        )}

        {/* Copy Link */}
        <button
          onClick={handleCopyLink}
          className="flex items-center space-x-2 px-4 py-2 bg-secondary-100 text-secondary-700 rounded-lg hover:bg-secondary-200 transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-green-600">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              <span className="text-sm font-medium">Copy Link</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}