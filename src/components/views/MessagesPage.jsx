import React, { useState, useEffect, useRef } from 'react';

const chatItems = [
	{ id: 0, name: 'Design chat', preview: 'Jessie Rollins sent...', time: '4m', unread: 1, avatar: 'DC', hasImage: false },
	{ id: 1, name: 'Osmond Campos', preview: 'You: Hey! We are read...', time: '20m', unread: 0, avatar: null, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=44&h=44&fit=crop', hasImage: true },
	{ id: 2, name: 'Jayden Church', preview: 'I prepared some varia...', time: '1h', unread: 0, avatar: null, image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=44&h=44&fit=crop', hasImage: true },
	{ id: 3, name: 'Jacob Mcleod', preview: 'And send me the photo...', time: '10m', unread: 0, avatar: null, image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=44&h=44&fit=crop', hasImage: true },
	{ id: 4, name: 'Jasmin Lowery', preview: 'You: OK! Let\'s discuss it on th...', time: '20m', unread: 0, avatar: null, image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=44&h=44&fit=crop', hasImage: true },
	{ id: 5, name: 'Zaid Myers', preview: 'You: Hey! We are ready to in...', time: '45m', unread: 0, avatar: null, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=44&h=44&fit=crop', hasImage: true },
	{ id: 6, name: 'Anthony Cordanes', preview: 'What do you think?', time: '1d', unread: 0, avatar: null, image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=44&h=44&fit=crop', hasImage: true },
	{ id: 7, name: 'Conner Garcia', preview: 'You: I think it would be perfe...', time: '2d', unread: 0, avatar: null, image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=44&h=44&fit=crop', hasImage: true },
	{ id: 8, name: 'Vanessa Cox', preview: 'Voice message', time: '2d', unread: 0, avatar: null, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=44&h=44&fit=crop', hasImage: true },
];

function MessagesPage() {
	const [selectedChatId, setSelectedChatId] = useState(0); // 0 is the first chat item
	const containerRef = useRef(null);

	const handleChatClick = (chatId) => {
		setSelectedChatId(chatId);
	};

	useEffect(() => {
		const container = containerRef.current?.querySelector('.chatListContainer');
		if (!container) return;

		// Clear existing content
		container.innerHTML = '';

		// Render each chat item
		chatItems.forEach((item) => {
			const isActive = item.id === selectedChatId;
			const chatItem = document.createElement('div');
			chatItem.className = 'chatItem';
			chatItem.style.cssText = `
				padding: 12px 12px;
				${isActive ? 'border-left: 3px solid var(--primary-400);' : 'border-left: 3px solid transparent;'}
				background: ${isActive ? 'var(--primary-100)' : 'transparent'};
				cursor: pointer;
				transition: all 0.2s;
				display: flex;
				gap: 12px;
				align-items: flex-start;
			`;
			
			chatItem.onclick = () => handleChatClick(item.id);
			chatItem.onmouseenter = () => {
				if (!isActive) chatItem.style.background = '#f6f9ff';
			};
			chatItem.onmouseleave = () => {
				if (!isActive) chatItem.style.background = 'transparent';
			};

			// Avatar or Image
			if (item.hasImage && item.image) {
				const img = document.createElement('img');
				img.src = item.image;
				img.alt = item.name;
				img.style.cssText = `
					width: 44px;
					height: 44px;
					border-radius: 10px;
					object-fit: cover;
					flex-shrink: 0;
				`;
				chatItem.appendChild(img);
			} else {
				const avatar = document.createElement('div');
				avatar.className = 'chatAvatar';
				avatar.style.cssText = `
					width: 44px;
					height: 44px;
					background: var(--primary-500);
					border-radius: 10px;
					display: flex;
					align-items: center;
					justify-content: center;
					color: white;
					font-weight: 600;
					font-size: 16px;
					flex-shrink: 0;
				`;
				avatar.textContent = item.avatar;
				chatItem.appendChild(avatar);
			}

			// Chat Info
			const chatInfo = document.createElement('div');
			chatInfo.className = 'chatInfo';
			chatInfo.style.cssText = 'flex: 1; min-width: 0;';

			const chatName = document.createElement('div');
			chatName.className = 'chatName';
			chatName.style.cssText = `
				font-weight: 600;
				color: #1f2937;
				font-size: 14px;
				margin-bottom: 2px;
			`;
			chatName.textContent = item.name;

			const chatPreview = document.createElement('div');
			chatPreview.className = 'chatPreview';
			chatPreview.style.cssText = `
				font-size: 12px;
				color: ${isActive ? '#9ca3af' : '#6b7280'};
				white-space: nowrap;
				overflow: hidden;
				text-overflow: ellipsis;
			`;
			chatPreview.textContent = item.preview;

			const chatMeta = document.createElement('div');
			chatMeta.className = 'chatMeta';
			chatMeta.style.cssText = `
				font-size: 12px;
				color: #d1d5db;
				margin-top: 2px;
			`;
			chatMeta.textContent = item.time;

			chatInfo.appendChild(chatName);
			chatInfo.appendChild(chatPreview);
			chatInfo.appendChild(chatMeta);
			chatItem.appendChild(chatInfo);

			// Unread Badge
			if (item.unread > 0) {
				const badge = document.createElement('div');
				badge.className = 'unreadBadge';
				badge.style.cssText = `
					width: 20px;
					height: 20px;
					background: var(--primary-gradient);
					border-radius: 50%;
					display: flex;
					align-items: center;
					justify-content: center;
					color: white;
					font-size: 11px;
					font-weight: 600;
					flex-shrink: 0;
				`;
				badge.textContent = item.unread;
				chatItem.appendChild(badge);
			}

			container.appendChild(chatItem);
		});
	}, [selectedChatId]);

	return (
		<main className="main" style={{ padding: 0, width: '100vw', maxWidth: '100vw', margin: 0 }}>
			<div ref={containerRef}
				dangerouslySetInnerHTML={{ __html: `
<style>
  :root {
    --primary-gradient: linear-gradient(135deg, #4f8cff, #1e3c72);
    --primary-500: #1e3c72;
    --primary-400: #4f8cff;
    --primary-100: #eef3ff;
    --primary-200: #d6e3ff;
  }
</style>
<section class="designChatContainer" style="
  display: flex;
  height: 100vh;
  background: #f5f7fb;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', sans-serif;
  overflow: hidden;
  width: 100%;
  max-width: 100vw;
  margin: 0;
">
  <!-- LEFT SIDEBAR - CHAT LIST -->
  <div class="chatSidebar" style="
    width: 280px;
    background: white;
    border-right: 1px solid var(--primary-200);
    display: flex;
    flex-direction: column;
    box-shadow: 2px 0 8px rgba(0, 0, 0, 0.04);
  ">
    <!-- Search Bar -->
    <div class="searchBar" style="
      padding: 16px 12px;
      border-bottom: 1px solid var(--primary-200);
    ">
      <input type="text" placeholder="Search" style="
        width: 100%;
        padding: 10px 12px;
        border: 1px solid var(--primary-200);
        border-radius: 12px;
        background: #f5f7fb;
        font-size: 14px;
        color: #6b7280;
        outline: none;
      ">
    </div>

    <!-- Chat List -->
    <div class="chatListContainer" style="
      flex: 1;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
    ">
    </div>
  </div>

  <!-- MAIN CHAT AREA -->
  <div class="mainChatArea" style="
    flex: 1;
    display: flex;
    flex-direction: column;
    background: white;
  ">
    <!-- Chat Header -->
    <div class="chatHeader" style="
      padding: 16px 24px;
      border-bottom: none;
      background: var(--primary-gradient);
      display: flex;
      justify-content: space-between;
      align-items: center;
    ">
      <div class="headerTitle" style="
        font-size: 18px;
        font-weight: 800;
        color: white;
      ">Design chat</div>
      <div class="headerSubtitle" style="
        font-size: 13px;
        color: rgba(255,255,255,0.8);
      ">23 members, 10 online</div>
      <div class="headerIcons" style="
        display: flex;
        gap: 16px;
        align-items: center;
      ">
        <svg style="width: 20px; height: 20px; color: rgba(255,255,255,0.9); cursor: pointer;" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.35-4.35"></path></svg>
        <svg style="width: 20px; height: 20px; color: rgba(255,255,255,0.9); cursor: pointer;" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
        <svg style="width: 20px; height: 20px; color: rgba(255,255,255,0.9); cursor: pointer;" fill="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>
      </div>
    </div>

    <!-- Messages Container -->
    <div class="messagesContainer" style="
      flex: 1;
      overflow-y: auto;
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      width:1079px;
    ">
      <!-- Message Group 1 -->
      <div class="messageGroup" style="
        display: flex;
        gap: 12px;
        margin-bottom: 16px;
      ">
        <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop" alt="Jasmin" style="
          width: 40px;
          height: 40px;
          border-radius: 8px;
          object-fit: cover;
          flex-shrink: 0;
        ">
        <div class="messageContent" style="
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 4px;
        ">
          <div class="senderName" style="
            font-weight: 600;
            font-size: 14px;
            color: #1f2937;
          ">Jasmin Lowery</div>
          <div class="messageBubble" style="
          background: var(--primary-100);
            padding: 12px 16px;
            border-radius: 12px;
            max-width: 400px;
            font-size: 14px;
            color: #4b5563;
            line-height: 1.5;
          ">I added new flows to our design system. Now you can use them for your projects!</div>
          <div class="messageTime" style="
            font-size: 12px;
            color: #d1d5db;
            display: flex;
            gap: 8px;
          ">09:20 <span style="color: #9ca3af;">23</span></div>
        </div>
      </div>

      <!-- Message Group 2 -->
      <div class="messageGroup" style="
        display: flex;
        gap: 12px;
        margin-bottom: 16px;
      ">
        <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop" alt="Alex" style="
          width: 40px;
          height: 40px;
          border-radius: 8px;
          object-fit: cover;
          flex-shrink: 0;
        ">
        <div class="messageContent" style="
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 4px;
        ">
          <div class="senderName" style="
            font-weight: 600;
            font-size: 14px;
            color: #1f2937;
          ">Alex Hunt</div>
          <div class="messageBubble" style="
          background: var(--primary-100);
            padding: 12px 16px;
            border-radius: 12px;
            max-width: 400px;
            font-size: 14px;
            color: #4b5563;
            line-height: 1.5;
          ">Hey guys! Important news!</div>
          <div class="messageTime" style="
            font-size: 12px;
            color: #d1d5db;
          ">09:24</div>
        </div>
      </div>

      <!-- Message Group 3 -->
      <div class="messageGroup" style="
        display: flex;
        gap: 12px;
        margin-bottom: 16px;
      ">
        <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop" alt="Alex" style="
          width: 40px;
          height: 40px;
          border-radius: 8px;
          object-fit: cover;
          flex-shrink: 0;
        ">
        <div class="messageContent" style="
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 4px;
        ">
          <div class="messageBubble" style="
            background: var(--primary-100);
            padding: 12px 16px;
            border-radius: 12px;
            max-width: 400px;
            font-size: 14px;
            color: #4b5563;
            line-height: 1.5;
          ">Our intern has successfully completed his probationary period and is a part of our team!</div>
          <div class="messageReactions" style="
            display: flex;
            gap: 8px;
            align-items: center;
            margin-top: 8px;
            font-size: 12px;
          ">
            <span style="background: #fca5a5; padding: 4px 8px; border-radius: 6px; color: #7f1d1d;">🔥</span>
            <span style="color: #9ca3af;">5</span>
            <span style="background: #fca5a5; padding: 4px 8px; border-radius: 6px; color: #7f1d1d;">👏</span>
            <span style="color: #9ca3af;">4</span>
            <span style="color: #9ca3af; margin-left: 8px;">16</span>
            <span style="color: #9ca3af;">09:24</span>
          </div>
        </div>
      </div>

      <!-- Image Message -->
      <div class="messageGroup" style="
        display: flex;
        gap: 12px;
        margin-bottom: 16px;
      ">
        <div style="width: 40px; flex-shrink: 0;"></div>
        <div style="
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 4px;
        ">
          <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=300&h=200&fit=crop" alt="Team photo" style="
            width: 300px;
            border-radius: 12px;
            object-fit: cover;
          ">
          <div class="messageTime" style="
            font-size: 12px;
            color: #d1d5db;
          ">09:30</div>
        </div>
      </div>

      <!-- User Message (Right side) -->
      <div class="messageGroup userMessage" style="
        display: flex;
        justify-content: flex-end;
        gap: 12px;
        margin-bottom: 16px;
      ">
        <div class="messageContent" style="
          display: flex;
          flex-direction: column;
          gap: 4px;
          align-items: flex-end;
        ">
          <div class="messageBubble" style="
            background: var(--primary-gradient);
            color: white;
            padding: 12px 16px;
            border-radius: 12px;
            max-width: 400px;
            font-size: 14px;
            line-height: 1.5;
          ">Jaden, my congratulations! I will be glad to work with you on a new project 😊</div>
          <div class="messageTime" style="
            font-size: 12px;
            color: #d1d5db;
          ">09:27</div>
        </div>
        <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop" alt="User" style="
          width: 40px;
          height: 40px;
          border-radius: 8px;
          object-fit: cover;
          flex-shrink: 0;
        ">
      </div>

      <!-- Audio Message -->
      <div class="messageGroup" style="
        display: flex;
        gap: 12px;
      ">
        <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop" alt="Jessie" style="
          width: 40px;
          height: 40px;
          border-radius: 8px;
          object-fit: cover;
          flex-shrink: 0;
        ">
        <div class="messageContent" style="
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 4px;
        ">
          <div class="senderName" style="
            font-weight: 600;
            font-size: 14px;
            color: #1f2937;
          ">Jessie Rollins</div>
          <div class="audioMessage" style="
            background: #f3f0ff;
            padding: 12px 16px;
            border-radius: 12px;
            display: flex;
            align-items: center;
            gap: 12px;
            width: 280px;
          ">
            <button style="
              width: 36px;
              height: 36px;
              background: #7c3aed;
              border: none;
              border-radius: 50%;
              color: white;
              cursor: pointer;
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 14px;
            ">▶</button>
            <svg style="height: 30px; flex: 1;" viewBox="0 0 100 40" preserveAspectRatio="none">
              <rect x="5" y="15" width="4" height="10" fill="#1e3c72" opacity="0.85"></rect>
              <rect x="12" y="10" width="4" height="20" fill="#1e3c72" opacity="0.92"></rect>
              <rect x="19" y="8" width="4" height="24" fill="#1e3c72"></rect>
              <rect x="26" y="12" width="4" height="16" fill="#1e3c72" opacity="0.92"></rect>
              <rect x="33" y="6" width="4" height="28" fill="#1e3c72"></rect>
              <rect x="40" y="10" width="4" height="20" fill="#1e3c72" opacity="0.92"></rect>
              <rect x="47" y="14" width="4" height="12" fill="#1e3c72" opacity="0.85"></rect>
              <rect x="54" y="16" width="4" height="8" fill="#1e3c72" opacity="0.75"></rect>
              <rect x="61" y="18" width="4" height="4" fill="#1e3c72" opacity="0.65"></rect>
            </svg>
          </div>
          <div class="messageTime" style="
            font-size: 12px;
            color: #d1d5db;
          ">09:30</div>
        </div>
      </div>
    </div>

    <!-- Input Area -->
    <div class="inputArea" style="
      padding: 16px 24px;
      border-top: 1px solid var(--primary-200);
      display: flex;
      gap: 12px;
      align-items: flex-end;
    ">
      <svg style="width: 20px; height: 20px; color: #9ca3af; cursor: pointer; flex-shrink: 0;" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"></path></svg>
      <input type="text" placeholder="Your message" style="
        flex: 1;
        padding: 12px 16px;
        border: 1px solid var(--primary-200);
        border-radius: 24px;
        background: #f5f7fb;
        font-size: 14px;
        color: #1f2937;
        outline: none;
      ">
      <svg style="width: 20px; height: 20px; color: #9ca3af; cursor: pointer; flex-shrink: 0;" fill="currentColor" viewBox="0 0 24 24"><path d="M16.6915026,12.4744748 L3.50612381,13.2599618 C3.19218622,13.2599618 3.03521743,13.4170592 3.03521743,13.5741566 L1.15159189,20.0151496 C0.8376543,20.8006365 0.99,21.89 1.77946707,22.52 C2.41,22.99 3.50612381,23.1 4.13399899,22.99 L21.714504,14.0454487 C22.6563168,13.5741566 23.1272231,12.6315722 22.9702544,11.6889879 L4.13399899,1.01004682 C3.34915502,0.9 2.40734225,0.9 1.77946707,1.4629493 C0.994623095,2.0259241 0.837654301,3.11501213 1.15159189,3.90049183 L3.03521743,10.3414849 C3.03521743,10.4985824 3.19218622,10.6556798 3.50612381,10.6556798 L16.6915026,11.4411667 C16.6915026,11.4411667 17.1624089,11.4411667 17.1624089,12.0041164 C17.1624089,12.4754085 16.6915026,12.4744748 16.6915026,12.4744748 Z"></path></svg>
    </div>
  </div>

  <!-- RIGHT SIDEBAR - GROUP INFO -->
  <div class="groupInfoSidebar" style="
    width: 300px;
    background: white;
    border-left: 1px solid var(--primary-200);
    display: flex;
    flex-direction: column;
    box-shadow: -2px 0 8px rgba(0, 0, 0, 0.04);
  ">
    <!-- Header -->
    <div class="groupInfoHeader" style="
      padding: 16px 20px;
      border-bottom: 1px solid var(--primary-200);
      display: flex;
      justify-content: space-between;
      align-items: center;
    ">
      <div class="headerTitle" style="
        font-size: 16px;
        font-weight: 600;
        color: #1f2937;
      ">Group Info</div>
      <button style="
        background: none;
        border: none;
        font-size: 20px;
        color: #9ca3af;
        cursor: pointer;
      ">×</button>
    </div>

    <!-- Info Content -->
    <div class="infoContent" style="
      flex: 1;
      overflow-y: auto;
      padding: 16px 20px;
      display: flex;
      flex-direction: column;
      gap: 20px;
    ">
      <!-- Files Section -->
      <div class="infoSection" style="
        border-bottom: 1px solid #f0ebff;
        padding-bottom: 16px;
      ">
        <div class="sectionTitle" style="
          font-weight: 600;
          color: #1f2937;
          font-size: 14px;
          margin-bottom: 12px;
        ">Files</div>
        
        <div class="fileItem" style="
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 8px 0;
      border-bottom: 1px solid var(--primary-100);
        ">
          <div style="display: flex; align-items: center; gap: 8px;">
            <svg style="width: 18px; height: 18px; color: #9ca3af;" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zm-5.04-6.71l-2.75 3.54h2.86v2h-8v-2h2.86L6.5 6.5h2.1l2.5 3.29L13.6 6.5h2.1l-4.24 5.79z"></path></svg>
            <span style="font-size: 14px; color: #1f2937;">265 photos</span>
          </div>
          <svg style="width: 16px; height: 16px; color: #d1d5db;" fill="currentColor" viewBox="0 0 24 24"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"></path></svg>
        </div>

        <div class="fileItem" style="
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 8px 0;
          border-bottom: 1px solid #f3f0ff;
        ">
          <div style="display: flex; align-items: center; gap: 8px;">
            <svg style="width: 18px; height: 18px; color: #9ca3af;" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zm-5-9h3v2h-3z"></path></svg>
            <span style="font-size: 14px; color: #1f2937;">13 videos</span>
          </div>
          <svg style="width: 16px; height: 16px; color: #d1d5db;" fill="currentColor" viewBox="0 0 24 24"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"></path></svg>
        </div>

        <div class="fileItem" style="
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 8px 0;
          border-bottom: 1px solid #f3f0ff;
        ">
          <div style="display: flex; align-items: center; gap: 8px;">
            <svg style="width: 18px; height: 18px; color: #9ca3af;" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14z"></path></svg>
            <span style="font-size: 14px; color: #1f2937;">378 files</span>
          </div>
          <svg style="width: 16px; height: 16px; color: #d1d5db;" fill="currentColor" viewBox="0 0 24 24"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"></path></svg>
        </div>

        <div class="fileItem" style="
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 8px 0;
          border-bottom: 1px solid #f3f0ff;
        ">
          <div style="display: flex; alignments: center; gap: 8px;">
            <svg style="width: 18px; height: 18px; color: #9ca3af;" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3C6.48 3 2 6.82 2 11.5 2 15.84 5.58 19.408 10 20.478V21h4v-0.522c4.42-1.07 8-5.638 8-9.978C22 6.82 17.52 3 12 3zm0 16c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"></path></svg>
            <span style="font-size: 14px; color: #1f2937;">21 audio files</span>
          </div>
          <svg style="width: 16px; height: 16px; color: #d1d5db;" fill="currentColor" viewBox="0 0 24 24"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"></path></svg>
        </div>

        <div class="fileItem" style="
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 8px 0;
        ">
          <div style="display: flex; align-items: center; gap: 8px;">
            <svg style="width: 18px; height: 18px; color: #9ca3af;" fill="currentColor" viewBox="0 0 24 24"><path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"></path></svg>
            <span style="font-size: 14px; color: #1f2937;">45 shared links</span>
          </div>
          <svg style="width: 16px; height: 16px; color: #d1d5db;" fill="currentColor" viewBox="0 0 24 24"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"></path></svg>
        </div>
      </div>

      <!-- Voice Messages -->
      <div class="infoSection" style="
        border-bottom: 1px solid #f0ebff;
        padding-bottom: 16px;
      ">
        <div class="fileItem" style="
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 8px 0;
        ">
          <div style="display: flex; align-items: center; gap: 8px;">
            <svg style="width: 18px; height: 18px; color: #9ca3af;" fill="currentColor" viewBox="0 0 24 24"><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"></path></svg>
            <span style="font-size: 14px; color: #1f2937;">2,589 voice messages</span>
          </div>
        </div>
      </div>

      <!-- Members Section -->
      <div class="membersSection">
        <div class="sectionTitle" style="
          font-weight: 600;
          color: #1f2937;
          font-size: 14px;
          margin-bottom: 12px;
        ">23 members</div>

        <div class="memberItem" style="
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 10px 0;
          border-bottom: 1px solid #f3f0ff;
        ">
          <div style="display: flex; align-items: center; gap: 10px;">
            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=32&h=32&fit=crop" alt="Tanisha" style="
              width: 32px;
              height: 32px;
              border-radius: 6px;
              object-fit: cover;
            ">
            <div style="display: flex; flex-direction: column;">
              <span style="font-size: 13px; font-weight: 500; color: #1f2937;">Tanisha Combs</span>
              <span style="font-size: 12px; color: #9ca3af;">admin</span>
            </div>
          </div>
        </div>

        <div class="memberItem" style="
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 10px 0;
          border-bottom: 1px solid #f3f0ff;
        ">
          <div style="display: flex; align-items: center; gap: 10px;">
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop" alt="Alex" style="
              width: 32px;
              height: 32px;
              border-radius: 6px;
              object-fit: cover;
            ">
            <div style="display: flex; flex-direction: column;">
              <span style="font-size: 13px; font-weight: 500; color: #1f2937;">Alex Hunt</span>
              <span style="font-size: 12px; color: #9ca3af;">member</span>
            </div>
          </div>
        </div>

        <div class="memberItem" style="
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 10px 0;
          border-bottom: 1px solid #f3f0ff;
        ">
          <div style="display: flex; align-items: center; gap: 10px;">
            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=32&h=32&fit=crop" alt="Jasmin" style="
              width: 32px;
              height: 32px;
              border-radius: 6px;
              object-fit: cover;
            ">
            <div style="display: flex; flex-direction: column;">
              <span style="font-size: 13px; font-weight: 500; color: #1f2937;">Jasmin Lowery</span>
              <span style="font-size: 12px; color: #9ca3af;">member</span>
            </div>
          </div>
        </div>

        <div class="memberItem" style="
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 10px 0;
          border-bottom: 1px solid #f3f0ff;
        ">
          <div style="display: flex; align-items: center; gap: 10px;">
            <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=32&h=32&fit=crop" alt="Max" style="
              width: 32px;
              height: 32px;
              border-radius: 6px;
              object-fit: cover;
            ">
            <div style="display: flex; flex-direction: column;">
              <span style="font-size: 13px; font-weight: 500; color: #1f2937;">Max Padilla</span>
              <span style="font-size: 12px; color: #9ca3af;">member</span>
            </div>
          </div>
        </div>

        <div class="memberItem" style="
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 10px 0;
          border-bottom: 1px solid #f3f0ff;
        ">
          <div style="display: flex; align-items: center; gap: 10px;">
            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=32&h=32&fit=crop" alt="Jessie" style="
              width: 32px;
              height: 32px;
              border-radius: 6px;
              object-fit: cover;
            ">
            <div style="display: flex; flex-direction: column;">
              <span style="font-size: 13px; font-weight: 500; color: #1f2937;">Jessie Rollins</span>
              <span style="font-size: 12px; color: #9ca3af;">member</span>
            </div>
          </div>
        </div>

        <div class="memberItem" style="
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 10px 0;
        ">
          <div style="display: flex; align-items: center; gap: 10px;">
            <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=32&h=32&fit=crop" alt="Lukas" style="
              width: 32px;
              height: 32px;
              border-radius: 6px;
              object-fit: cover;
            ">
            <div style="display: flex; flex-direction: column;">
              <span style="font-size: 13px; font-weight: 500; color: #1f2937;">Lukas Mcgowan</span>
              <span style="font-size: 12px; color: #9ca3af;">member</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <style>
    .chatSidebar::-webkit-scrollbar,
    .messagesContainer::-webkit-scrollbar,
    .infoContent::-webkit-scrollbar {
      width: 6px;
    }
    
    .chatSidebar::-webkit-scrollbar-track,
    .messagesContainer::-webkit-scrollbar-track,
    .infoContent::-webkit-scrollbar-track {
      background: transparent;
    }
    
    .chatSidebar::-webkit-scrollbar-thumb,
    .messagesContainer::-webkit-scrollbar-thumb,
    .infoContent::-webkit-scrollbar-thumb {
      background: #cbd5e1;
      border-radius: 3px;
    }

    .chatItem:hover {
      background: #f6f9ff;
    }

    @media (max-width: 1200px) {
      .groupInfoSidebar {
        display: none;
      }
    }

    @media (max-width: 768px) {
      .chatSidebar {
        width: 200px;
      }
      .groupInfoSidebar {
        display: none;
      }
    }

    @media (max-width: 600px) {
      .chatSidebar {
        width: 0;
        display: none;
      }
      .mainChatArea {
        width: 100%;
      }
    }
  </style>
</section>
				` }}
			/>
		</main>
	);
}

export default MessagesPage;
