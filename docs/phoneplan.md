
# Minstagram App Development Plan

## Overview
Minstagram is an Instagram parody social media app to be integrated into the existing phone system. The app will allow users to post photos, videos, go live, and interact with other players' content within the game world.

## Core Features

### 1. Content Creation & Sharing
- **Photo Capture**: Take photos using a built-in camera app
- **Video Recording**: Record short clips with audio capture
- **Media Gallery**: Access to stored photos/videos taken in-game
- **Post Creation**: Add captions, tags, and location to media
- **Live Streaming**: Go live for other players to watch with options for face view (selfie) or forward view (environment)
- **Video Calls**: Integrated with the existing phone call system for one-on-one or group video conversations

### 2. Social Features
- **Feed**: View posts from followed accounts
- **Likes & Comments**: Interact with posts
- **User Profiles**: Customizable profiles with bio and avatar
- **Follow System**: Follow other players to see their content
- **Notifications**: Receive alerts for interactions
- **Verification System**: Special badges for official faction accounts (police, EMS, government)
- **Job-Specific Features**: Enhanced reach for news reporters, special filters for different professions

### 3. Anti-Abuse Systems
- **Content Moderation**: Reporting system for inappropriate content
- **Automated Filtering**: Basic screening of captions and comments
- **User Blocking**: Ability to block problematic users
- **Admin Controls**: Server-side moderation tools for administrators
- **Rate Limiting**: Prevent spam by limiting posting frequency

### 4. Technical Integration
- **Phone Integration**: Seamless integration with existing phone system
- **Notification System**: Utilize existing notification framework
- **Data Storage**: Server-side storage for user content
- **Bandwidth Management**: Optimize media for game performance
- **Video Call Integration**: Leverage existing call system for video functionality

## Implementation Plan

### Phase 1: Base Structure & UI

#### 1.1 App Framework
- Create new `Minstagram` component in `src/cef/components/new-phone/components/minstagram/`
- Add app to the phone's app list in `index.tsx`
- Update `PhonePages` enum to include `MINSTAGRAM`
- Design basic UI layout with navigation
- Implement accessibility options (text size, color blind modes)

#### 1.2 Gallery Integration
- Create gallery interface to access photos/videos
- Implement file browsing functionality
- Design thumbnail view and full-screen view
- Add selection mechanism for sharing

### Phase 2: Core Functionality

#### 2.1 Camera App
- Create new camera interface
- Implement photo capture functionality
- Add video recording with audio capture
- Include basic filters and effects
- Save media to player's gallery
- Add front/back camera toggle for selfie/environment views

#### 2.2 Post Creation & Viewing
- Design post creation interface
- Implement caption and tag system
- Create feed view for browsing posts
- Add like and comment functionality
- Implement profile viewing
- Add verification badge system for official accounts

#### 2.3 Live Streaming
- Design live stream interface
- Implement streaming mechanics with dual view options:
  - Face view (selfie camera)
  - Forward view (environment camera)
- Create viewer interface with chat
- Add notification system for live events
- Implement "invisible drone" concept for viewers to see streamer's environment
- Allow viewers to switch between views during live streams

#### 2.4 Video Call Integration
- Extend existing phone call system to support video
- Create video call interface with camera toggle
- Implement one-on-one and group video calling
- Add screen sharing functionality
- Integrate with contacts system

### Phase 3: Social Features & Polish

#### 3.1 Profile & Social Graph
- Create profile customization options
- Implement follow/unfollow functionality
- Design profile view with post grid
- Add user search functionality
- Implement verification system for official accounts
- Create job-specific profile features

#### 3.2 Notifications
- Integrate with existing notification system
- Create notification types for:
  - Likes and comments
  - New followers
  - Live stream starts
  - Direct messages
  - Video call requests

#### 3.3 Roleplay Enhancement
- Implement verified badges for official faction accounts
- Create special features for job roles:
  - News reporters get enhanced reach and special "Breaking News" tag
  - Police can post official warnings and alerts
  - EMS can share health advisories
  - Government officials can post official announcements
- Design in-app events and contests system
- Create sponsored post system for businesses

#### 3.4 Anti-Abuse Implementation
- Design reporting interface
- Implement user blocking functionality
- Create moderation queue for reported content
- Add automated filtering for inappropriate text
- Implement rate limiting for posts and comments

#### 3.5 Final Polish
- UI refinement and performance optimization
- Bug fixing and edge case handling
- User experience improvements
- Accessibility testing and refinement

## Technical Architecture

### Components Structure
```
src/cef/components/new-phone/components/minstagram/
├── index.tsx                  # Main Minstagram component
├── style.less                 # Styling
├── components/                # Sub-components
│   ├── Feed/                  # Feed view
│   ├── Profile/               # Profile view
│   ├── Camera/                # Camera interface
│   ├── Gallery/               # Media gallery
│   ├── Post/                  # Post component
│   ├── LiveStream/            # Live streaming
│   ├── VideoCall/             # Video call interface
│   ├── Moderation/            # Content moderation tools
│   └── Notifications/         # Notification handling
├── interfaces/                # TypeScript interfaces
└── enums/                     # Enums for Minstagram
```

### Data Models

#### Post
```typescript
interface MinstagramPost {
  id: string;
  author: number; // Player ID or phone number
  authorName: string;
  isVerified: boolean; // For official accounts
  jobRole?: string; // For job-specific features
  media: string; // URL or resource ID
  mediaType: 'photo' | 'video';
  caption: string;
  tags: string[];
  location?: string;
  timestamp: number;
  likes: number[];
  comments: MinstagramComment[];
  isReported: boolean;
  reportCount: number;
}
```

#### Comment
```typescript
interface MinstagramComment {
  id: string;
  author: number;
  authorName: string;
  isVerified: boolean;
  text: string;
  timestamp: number;
  isReported: boolean;
}
```

#### Profile
```typescript
interface MinstagramProfile {
  phoneNumber: number;
  username: string;
  bio: string;
  avatar: string;
  isVerified: boolean;
  verifiedType?: 'police' | 'ems' | 'government' | 'news' | 'business';
  jobRole?: string;
  followers: number[];
  following: number[];
  blockedUsers: number[];
  posts: string[]; // IDs of posts
  accessibilitySettings: {
    textSize: 'small' | 'medium' | 'large';
    colorBlindMode: 'off' | 'protanopia' | 'deuteranopia' | 'tritanopia';
    highContrast: boolean;
  };
}
```

#### Live Stream
```typescript
interface MinstagramLiveStream {
  id: string;
  broadcaster: number;
  broadcasterName: string;
  isVerified: boolean;
  title: string;
  viewers: number[];
  startTime: number;
  active: boolean;
  viewMode: 'face' | 'environment' | 'both';
  allowViewerSwitching: boolean;
}
```

#### Video Call
```typescript
interface MinstagramVideoCall {
  id: string;
  participants: number[];
  initiator: number;
  startTime: number;
  active: boolean;
  isGroupCall: boolean;
  screenSharing: boolean;
}
```

### Server-Side Components

The server will need to handle:
1. Media storage and retrieval
2. Social graph management (follows, etc.)
3. Feed generation and updating
4. Notification dispatch
5. Live stream coordination
6. Video call signaling and management
7. Moderation and anti-abuse measures
8. Special permissions for verified accounts
9. Event and contest management

## Integration with Existing Phone System

### App Registration
Add Minstagram to the apps array in the phone's state:

```typescript
apps: [
  // Existing apps
  {
    name: LangString("components.new-phone.index.minstagram"),
    isBig: false,
    page: PhonePages.MINSTAGRAM,
    icon: "minstagram",
    isBlock: false,
  },
  // Other apps
]
```

### Notification Integration
Leverage the existing notification system:

```typescript
CustomEvent.triggerServer("phone:showalert", 
  "minstagram",
  "New Like",
  "@user liked your post",
  "default",
  5000
);
```

### Video Call Integration
Extend the existing call system:

```typescript
// Starting a video call
CustomEvent.triggerServer("phone:startVideoCall", targetNumber);

// Receiving a video call
CustomEvent.register("phone:incomingVideoCall", (caller: string) => {
  this.setState({
    incomingVideoCall: caller,
    page: PhonePages.MINSTAGRAM,
    minstagramState: { view: 'videoCall', callerId: caller },
    opened: true,
  });
});
```

### Navigation
Implement navigation to and from the Minstagram app:

```typescript
// Navigate to Minstagram
this.setState({ ...this.state, page: PhonePages.MINSTAGRAM });

// Navigate to specific post within Minstagram
this.setState({ 
  ...this.state, 
  page: PhonePages.MINSTAGRAM,
  minstagramState: { view: 'post', postId: 'id123' }
});
```

## User Experience Considerations

### Performance
- Optimize image and video loading
- Implement lazy loading for feed
- Cache frequently accessed data
- Compress media for in-game use

### Immersion
- Design UI to match the game's aesthetic
- Create realistic interactions and animations
- Implement appropriate loading times
- Add random NPC-generated content for realism

### Accessibility
- Color blind modes for UI elements (protanopia, deuteranopia, tritanopia)
- Text size adjustment options (small, medium, large)
- High contrast mode for better readability
- Clear iconography with text labels
- Keyboard/controller navigation support

### Live Streaming Experience

#### Technical Implementation
- Utilize `mp.cameras.new(...)` on viewer clients to render streamer's perspective
- Position camera dynamically based on streamer's coordinates and rotation
- Synchronize camera position data in real-time between streamer and viewers
- Use CEF only for UI overlays (comments, reactions, controls) - not for rendering game footage

#### For Streamers:
- Simple controls to toggle between face and environment views
- Audio quality indicators
- Viewer count and live comments
- Stream health metrics
- Position data automatically shared with viewers

#### For Viewers:
- View switching capability (if enabled by streamer):
  - **Selfie View**: Camera positioned slightly in front of streamer's face, pointing at them
  - **Environment View**: Camera positioned at streamer's eye level, seeing what they see
  <!-- - **Drone View**: Free-floating camera that follows streamer from adjustable distance
<!-- - Picture-in-picture option combining multiple camera angles simultaneously -->  Not Now  
- Comment and reaction system overlaid on the stream view
- Minimap showing relative position to streamer

#### "Invisible Drone" Implementation -- Not Now
- Create a secondary camera using `mp.cameras.new('default', streamerPosition, new mp.Vector3(0,0,0), 40)` 
- Position camera at variable height and distance from streamer
- Apply slight lag to camera movement for realistic drone-like motion
- Allow viewers to adjust:
  - Distance from streamer (zoom)
  - Height above streamer
  - Viewing angle (orbit around streamer)
- Implement collision detection to prevent camera clipping through objects

#### Camera Synchronization
```typescript
// On streamer client
const broadcastPosition = () => {
  const playerPos = mp.players.local.position;
  const playerRot = mp.players.local.rotation;
  mp.events.callRemote('minstagram:streamPositionUpdate', 
    JSON.stringify({
      x: playerPos.x, 
      y: playerPos.y, 
      z: playerPos.z,
      rx: playerRot.x,
      ry: playerRot.y,
      rz: playerRot.z,
      viewMode: currentViewMode
    })
  );
};

// On viewer client
mp.events.add('minstagram:updateStreamPosition', (positionData) => {
  const data = JSON.parse(positionData);
  updateStreamCamera(data);
});

const updateStreamCamera = (data) => {
  // Different camera positioning based on viewMode
  switch(data.viewMode) {
    case 'selfie':
      // Position camera to face the streamer
      const selfiePos = calculateSelfieCameraPosition(data);
      streamCamera.setCoord(selfiePos.x, selfiePos.y, selfiePos.z);
      streamCamera.pointAtCoord(data.x, data.y, data.z + 0.8); // Point at streamer's face
      break;
    case 'environment': Not Now
      // Position camera at streamer's eye level
      streamCamera.setCoord(data.x, data.y, data.z + 0.8);
      streamCamera.setRot(data.rx, data.ry, data.rz, 2);
      break;
    case 'drone': Not NOW
      // Position camera like a drone following streamer
      const dronePos = calculateDronePosition(data, userDroneSettings);
      streamCamera.setCoord(dronePos.x, dronePos.y, dronePos.z);
      streamCamera.pointAtCoord(data.x, data.y, data.z);
      break;
  }
}


This approach:
1. Uses the game's native camera system for realistic rendering
2. Provides multiple viewing perspectives (selfie, environment, drone (Not Now))
3. Eliminates the need to stream actual video data, reducing bandwidth requirements
4. Creates a more immersive experience by rendering the game world directly
5. Allows for interactive camera controls for viewers

The implementation uses position synchronization between streamer and viewers, with different camera positioning algorithms depending on the selected view mode. The CEF interface is used only for the UI overlay (comments, controls, etc.) rather than trying to render the actual game footage through CEF.



## Camera App & Gallery Integration: Technical Overview

### Camera App Invention & Workflow
The Minstagram camera app is a custom in-game application that allows users to:
- Take high-quality photos and record videos directly from their phone UI
- Switch between front (selfie) and rear (environment) camera modes
- Preview captured media before saving
- Apply basic filters or effects (optional, for immersion)

#### How the Camera App Works
1. **User opens the Camera app** from the Minstagram or phone home screen.
2. **Camera UI** overlays the game world, providing controls for:
   - Capture photo
   - Start/stop video recording
   - Switch camera (selfie/environment)
   - Preview last shot
3. **When a photo or video is captured:**
   - The game engine captures the current screen or video buffer
   - The media is temporarily stored on the client
   - The user can preview, retake, or accept the media
4. **On acceptance:**
   - The media file is uploaded to the CDN (see Gallery & CDN Integration section)
   - The returned CDN URL and media ID are saved in the user's gallery and/or attached to a new Minstagram post

#### Integration with Gallery
- The gallery app displays all media entries (photos/videos) for the user, using the CDN URLs
- Users can select media from the gallery to create new posts, share, or delete
- Deleting from the gallery triggers a CDN delete request (removes from both gallery and CDN)
- Gallery thumbnails and previews are loaded from the CDN for fast access

#### Technical Flow
1. **Capture**: Camera app captures image/video and stores locally
2. **Upload**: On user confirmation, media is uploaded to CDN via backend API
3. **Store**: CDN returns a URL and ID; these are stored in the user's gallery data (database or local storage)
4. **Display**: Gallery UI loads and displays media using the CDN URLs
5. **Delete**: User can delete media, which removes it from gallery and sends a delete request to the CDN

#### Example User Journey
- User opens Camera app, takes a selfie
- Accepts the photo, which uploads to CDN
- Photo appears instantly in the gallery (using CDN URL)
- User selects the photo to create a Minstagram post (Optional)
- Later, user deletes the photo from gallery, which also deletes it from CDN

### Security & Privacy
- All uploads and deletes are handled server-side to protect API keys
- Only the user (and authorized systems) can delete their own media
- CDN URLs are public for viewing, but upload/delete is always authenticated

## Gallery & CDN Integration: Technical Overview

### Overview
The Minstagram photo and video gallery will use a CDN for media storage and delivery, leveraging the fivemanage (fmapi.net) API. This ensures fast, scalable, and reliable access to user-generated content, and offloads heavy media storage from the game server.

### Uploading Media
- **Images**: Upload via POST to `https://fmapi.net/api/v2/image`
- **Videos**: Upload via POST to `https://fmapi.net/api/v2/video`
- **Metadata**: Optional JSON metadata (name, description, etc.) can be attached
- **Authentication**: All requests require an API token in the `Authorization` header

#### Example: Uploading an Image
```js
const axios = require('axios');
const fs = require('fs');
const FormData = require('form-data');

const apiKey = 'YOUR_API_TOKEN';
const url = 'https://fmapi.net/api/v2/image';
const formData = new FormData();
formData.append('file', fs.createReadStream('image.png'));
formData.append('metadata', JSON.stringify({
  name: 'My image',
  description: 'This is my image',
}));

axios.post(url, formData, {
  headers: {
    ...formData.getHeaders(),
    Authorization: apiKey,
  }
}).then(res => {
  console.log(res.data.url); // CDN URL for the image
});
```

#### Example: Uploading a Video
```js
const axios = require('axios');
const fs = require('fs');
const FormData = require('form-data');

const apiKey = 'YOUR_API_TOKEN';
const url = 'https://fmapi.net/api/v2/video';
const formData = new FormData();
formData.append('file', fs.createReadStream('video.mp4'));
formData.append('metadata', JSON.stringify({
  name: 'My video',
  description: 'This is a video of something cool',
}));

axios.post(url, formData, {
  headers: {
    ...formData.getHeaders(),
    Authorization: apiKey,
  }
}).then(res => {
  console.log(res.data.url); // CDN URL for the video
});
```

#### API Response Example
```json
{
  "data": {
    "id": "7F9pGhN8qwErT1vx5aZk",
    "url": "https://i.fmfile.com/6E9pGhN8qwErT1vx5aZk/7F9pGhN8qwErT1vx5aZk.mp4"
  },
  "status": "ok"
}
```

### Retrieving Media
- Store the returned CDN URL in the Minstagram post or gallery entry
- Use the CDN URL directly in the client for image/video display
- No authentication required for public access (read)

### Deleting Media
- Send a DELETE request to `https://fmapi.net/api/video/delete/:id` (or `/image/delete/:id`)
- The `:id` is obtained from the upload response
- Requires API token in the `Authorization` header

#### Example: Deleting a Video
```js
const axios = require('axios');
const options = {
  method: 'DELETE',
  url: 'https://fmapi.net/api/video/delete/7F9pGhN8qwErT1vx5aZk',
  headers: {
    Authorization: 'YOUR_API_TOKEN'
  }
};
axios.request(options).then(function (response) {
  console.log(response.data);
});
```

### Security & Best Practices
- Never expose the API token to the client/browser; all uploads/deletes should be proxied through a secure backend
- Validate file types and sizes before upload
- Store only the CDN URL and media ID in your database
- Handle CDN errors gracefully and provide user feedback

### Benefits
- Offloads heavy media storage and bandwidth from your game server
- Fast, global delivery of images and videos
- Scalable for large numbers of users and posts
- Simple integration with existing gallery and post creation flows

### Integration Points in Minstagram
- **Gallery**: All user media is uploaded to CDN and displayed via CDN URLs
- **Post Creation**: On post, upload media to CDN, store returned URL in post data
- **Post Deletion**: When a post is deleted, also delete the media from CDN using its ID
- **Profile/Feed**: All images/videos in profiles and feeds are loaded from CDN URLs

## Implementation Timeline

### Week 1-2: Setup & Basic Structure
- Create app skeleton
- Implement basic navigation
- Design initial UI components
- Set up accessibility options

### Week 3-4: Core Features
- Implement gallery and camera
- Create post viewing and creation
- Set up basic profile system
- Implement verification badge system

### Week 5-6: Social Features
- Implement follow system
- Create comments and likes
- Set up notification integration
- Build anti-abuse reporting system

### Week 7-8: Live Streaming & Video Calls
- Implement live streaming with view options
- Develop video call functionality
- Integrate with existing call system
- Create "invisible drone" viewing experience

### Week 9-10: Roleplay Features & Polish
- Implement job-specific features
- Create events and contests system
- Polish UI and interactions
- Bug fixing and optimization

## Resources Needed

### Asset Requirements
- App icon for phone menu
- UI elements and icons
- Sample/default images and videos
- Audio effects for interactions
- Verification badge designs for different factions
- Special effect assets for live streaming
- Video call interface elements

### Development Resources
- Frontend developer(s) for React components
- Backend developer(s) for server-side logic
- Designer for UI/UX
- QA tester for bug detection
- Accessibility expert for implementation and testing

## Future Enhancements (Post-MVP)

- Stories feature (temporary 24-hour content)
- Direct messaging system
- Filters and effects for photos/videos
- Discover page for trending content
- Hashtag system and search
- Location tagging and map integration
- Sponsored content from in-game businesses
- AI-generated responses for NPC accounts
- Virtual background options for video calls
- Livestream scheduling and notifications

## Conclusion

The Minstagram app will provide players with a realistic social media experience within the game, enhancing immersion and providing new ways for players to interact. By leveraging the existing phone framework and notification system, we can create a seamless integration that feels like a natural extension of the game world. The addition of roleplay-enhancing features, accessibility options, video calls, and advanced live streaming will make Minstagram a central hub for player interaction and expression in the game environment.
```

The updates include:

1. **Anti-Abuse Systems** as a dedicated section under Core Features
2. **Roleplay Enhancement features** including:
   - Verified badges for official faction accounts
   - Job-specific features for different roles
   - Events and contests system
3. **Accessibility Options** in the User Experience section:
   - Color blind modes
   - Text size adjustment
   - High contrast options
4. **Video Call Integration** with the existing phone system:
   - One-on-one and group video calls
   - Screen sharing
   - Integration with the current call system
5. **Enhanced Live Streaming** features:
   - Toggle between face view (selfie) and forward view (environment)
   - "Invisible drone" concept for viewers to see the streamer's environment
   - View switching capabilities for viewers
   - Picture-in-picture options

I've also updated the component structure, data models, implementation timeline, and resource requirements to reflect these new features.The updates include:

1. **Anti-Abuse Systems** as a dedicated section under Core Features
2. **Roleplay Enhancement features** including:
   - Verified badges for official faction accounts
   - Job-specific features for different roles
   - Events and contests system
3. **Accessibility Options** in the User Experience section:
   - Color blind modes
   - Text size adjustment
   - High contrast options
4. **Video Call Integration** with the existing phone system:
   - One-on-one and group video calls
   - Screen sharing
   - Integration with the current call system
5. **Enhanced Live Streaming** features:
   - Toggle between face view (selfie) and forward view (environment)
   - "Invisible drone" concept for viewers to see the streamer's environment
   - View switching capabilities for viewers
   - Picture-in-picture options

I've also updated the component structure, data models, implementation timeline, and resource requirements to reflect these new features.