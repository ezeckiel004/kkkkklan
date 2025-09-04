import React, { useState } from 'react';
import { ArrowLeft, Video, VideoOff, Mic, MicOff, Share, MessageCircle, Users, Settings, Maximize, Minimize, Pen, Type, Eraser, Palette } from 'lucide-react';

interface VirtualClassroomScreenProps {
  onBack: () => void;
}

const VirtualClassroomScreen: React.FC<VirtualClassroomScreenProps> = ({ onBack }) => {
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [showChat, setShowChat] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [selectedTool, setSelectedTool] = useState('pen');
  const [selectedColor, setSelectedColor] = useState('#ff0000');
  const [chatMessage, setChatMessage] = useState('');

  const currentSession = {
    studentName: 'Aminata Diallo',
    studentAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100',
    subject: 'Histoire du Mali',
    startTime: '14:00',
    duration: 60,
    isStudentOnline: true
  };

  const chatMessages = [
    {
      id: '1',
      sender: 'student',
      senderName: 'Aminata',
      message: 'Bonjour professeur !',
      timestamp: '14:00'
    },
    {
      id: '2',
      sender: 'teacher',
      senderName: 'Vous',
      message: 'Bonjour Aminata, comment allez-vous ?',
      timestamp: '14:01'
    },
    {
      id: '3',
      sender: 'student',
      senderName: 'Aminata',
      message: 'Très bien merci ! J\'ai hâte de commencer le cours.',
      timestamp: '14:02'
    }
  ];

  const annotationTools = [
    { id: 'pen', icon: Pen, label: 'Stylo' },
    { id: 'text', icon: Type, label: 'Texte' },
    { id: 'eraser', icon: Eraser, label: 'Gomme' }
  ];

  const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff', '#000000'];

  const sendMessage = () => {
    if (chatMessage.trim()) {
      // Add message logic here
      setChatMessage('');
    }
  };

  return (
    <div className={`${isFullscreen ? 'fixed inset-0 z-50' : 'min-h-screen'} bg-gray-900`}>
      {/* Header */}
      <div className="bg-gray-800 p-4 flex items-center justify-between text-white">
        <div className="flex items-center space-x-4">
          <button onClick={onBack} className="p-2 hover:bg-gray-700 rounded-lg">
            <ArrowLeft size={24} />
          </button>
          <div>
            <h1 className="font-semibold">{currentSession.subject}</h1>
            <p className="text-sm text-gray-300">avec {currentSession.studentName}</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1 text-sm">
            <div className={`w-2 h-2 rounded-full ${currentSession.isStudentOnline ? 'bg-green-500' : 'bg-red-500'}`} />
            <span>{currentSession.isStudentOnline ? 'En ligne' : 'Hors ligne'}</span>
          </div>
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-2 hover:bg-gray-700 rounded-lg"
          >
            {isFullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
          </button>
        </div>
      </div>

      <div className="flex h-[calc(100vh-80px)]">
        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Video Area */}
          <div className="flex-1 bg-black relative">
            {/* Teacher Video (Large) */}
            <div className="w-full h-full relative">
              {isVideoOn ? (
                <img
                  src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Teacher"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                  <div className="text-center text-white">
                    <VideoOff size={48} className="mx-auto mb-2" />
                    <p>Caméra désactivée</p>
                  </div>
                </div>
              )}

              {/* Student Video (Small) */}
              <div className="absolute top-4 right-4 w-32 h-24 bg-gray-800 rounded-lg overflow-hidden border-2 border-white">
                {currentSession.isStudentOnline ? (
                  <img
                    src={currentSession.studentAvatar}
                    alt="Student"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                    <VideoOff className="text-gray-400" size={20} />
                  </div>
                )}
              </div>

              {/* Screen Sharing Indicator */}
              {isScreenSharing && (
                <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                  Partage d'écran actif
                </div>
              )}

              {/* Annotation Overlay */}
              <div className="absolute inset-0 pointer-events-none">
                <svg className="w-full h-full">
                  {/* Annotation drawings would be rendered here */}
                </svg>
              </div>
            </div>
          </div>

          {/* Annotation Tools */}
          <div className="bg-gray-800 p-3 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                {annotationTools.map(tool => (
                  <button
                    key={tool.id}
                    onClick={() => setSelectedTool(tool.id)}
                    className={`p-2 rounded-lg transition-colors ${
                      selectedTool === tool.id
                        ? 'bg-blue-500 text-white'
                        : 'text-gray-300 hover:bg-gray-700'
                    }`}
                    title={tool.label}
                  >
                    <tool.icon size={18} />
                  </button>
                ))}
              </div>

              <div className="flex items-center space-x-1">
                <Palette className="text-gray-300" size={18} />
                {colors.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-6 h-6 rounded-full border-2 ${
                      selectedColor === color ? 'border-white' : 'border-gray-600'
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            <button className="text-gray-300 hover:text-white px-3 py-1 text-sm">
              Effacer tout
            </button>
          </div>

          {/* Controls */}
          <div className="bg-gray-800 p-4 flex items-center justify-center space-x-4">
            <button
              onClick={() => setIsVideoOn(!isVideoOn)}
              className={`p-3 rounded-full ${
                isVideoOn ? 'bg-gray-700 text-white' : 'bg-red-500 text-white'
              }`}
            >
              {isVideoOn ? <Video size={20} /> : <VideoOff size={20} />}
            </button>

            <button
              onClick={() => setIsAudioOn(!isAudioOn)}
              className={`p-3 rounded-full ${
                isAudioOn ? 'bg-gray-700 text-white' : 'bg-red-500 text-white'
              }`}
            >
              {isAudioOn ? <Mic size={20} /> : <MicOff size={20} />}
            </button>

            <button
              onClick={() => setIsScreenSharing(!isScreenSharing)}
              className={`p-3 rounded-full ${
                isScreenSharing ? 'bg-blue-500 text-white' : 'bg-gray-700 text-white'
              }`}
            >
              <Share size={20} />
            </button>

            <button
              onClick={() => setShowChat(!showChat)}
              className="p-3 rounded-full bg-gray-700 text-white relative"
            >
              <MessageCircle size={20} />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                3
              </span>
            </button>

            <button className="p-3 rounded-full bg-gray-700 text-white">
              <Settings size={20} />
            </button>

            <button className="px-6 py-3 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-colors">
              Terminer le cours
            </button>
          </div>
        </div>

        {/* Chat Sidebar */}
        {showChat && (
          <div className="w-80 bg-white flex flex-col">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center space-x-3">
                <Users size={20} className="text-gray-600" />
                <h3 className="font-semibold text-gray-800">Chat du cours</h3>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {chatMessages.map(message => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'teacher' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs px-3 py-2 rounded-lg ${
                      message.sender === 'teacher'
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    <p className="text-sm">{message.message}</p>
                    <p className={`text-xs mt-1 ${
                      message.sender === 'teacher' ? 'text-blue-100' : 'text-gray-500'
                    }`}>
                      {message.timestamp}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 border-t border-gray-200">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder="Tapez votre message..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button
                  onClick={sendMessage}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  Envoyer
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VirtualClassroomScreen;