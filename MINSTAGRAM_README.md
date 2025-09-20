# 📱 Minstagram - RAGE:MP Social Media App

A fully-featured Instagram-like social media app for RAGE:MP roleplay servers that allows players to share posts, go live, and interact with each other in an immersive RP experience.

## 🚀 Features

### 📷 Core Social Media Functions
- **Post Images & Videos**: Share RP moments with captions and hashtags
- **Like & Comment System**: Interactive engagement on posts
- **TikTok-style Vertical Feed**: Modern, mobile-friendly UI
- **Discover Page**: Find trending posts from around Los Santos

### 🔴 Live Streaming
- **Go Live**: Players can start live streams with `/golive [title]`
- **Real-time Viewers**: See who's watching your stream
- **Live Chat**: Interactive messaging during streams
- **Camera Attachment**: Viewers can watch streamers in real-time
- **Live Reactions**: Heart, clap, fire, and other emoji reactions

### 👥 Social Features  
- **Follow System**: Build your network in the RP community
- **Profile Pages**: View stats, posts, followers, and following
- **Story Highlights**: Showcase your best RP moments
- **Verified Accounts**: Blue checkmark system for special users

### 🎮 RP Integration
- **Character-Based**: All accounts tied to character IDs
- **Server Commands**: Easy-to-use chat commands
- **Immersive UI**: Consistent with phone app styling
- **Real-time Updates**: Live notifications and updates

## 🛠️ Installation

### 1. Database Setup
Run the SQL file to create required tables:
```sql
-- Execute minstagram_tables.sql in your MySQL database
```

### 2. Server-Side Setup
The following files are automatically loaded:
- `src/server/modules/minstagram.ts` - Main server logic
- `src/server/modules/minstagram.commands.ts` - Chat commands
- `src/server/modules/typeorm/entities/minstagram.ts` - Database entities

### 3. Client-Side Setup
Files are integrated into the existing phone system:
- `src/cef/components/new-phone/components/minstagram/` - All UI components
- Added to phone apps list automatically

### 4. Add Icon
Replace `src/cef/components/new-phone/assets/minstagram.png.placeholder` with an actual 46x46px PNG icon.

## 🎯 Usage

### Player Commands
```
/golive [title]         - Start a live stream
/endlive               - End your live stream  
/minstagrampost [text] - Create a text post
/minstagramstats       - View your Minstagram statistics
```

### Using the App
1. **Access**: Open phone → Minstagram app
2. **Navigate**: Use bottom nav (Home, Discover, Upload, Live, Profile)
3. **Post Content**: Tap Upload → Add caption → Share
4. **Go Live**: Profile page → "🔴 Go Live" button
5. **Watch Lives**: Live tab → Select streamer → Watch

### Live Streaming
- **Start**: Use `/golive` command or app button
- **Viewers**: Others can join via Live tab
- **Interaction**: Real-time chat and reactions
- **End**: Use `/endlive` command or app button

## 🗄️ Database Structure

### Tables Created
- `minstagram_posts` - User posts and content
- `minstagram_comments` - Comments on posts
- `minstagram_likes` - Like/unlike tracking  
- `minstagram_followers` - Follow relationships
- `minstagram_live_streams` - Live stream data

### Key Fields
- All content tied to `character_id` for RP integration
- JSON fields for complex data (viewers, settings)
- Timestamp tracking for proper chronological ordering
- Counters for performance (likes_count, comments_count)

## 🎨 UI Components

### Main Components
- **MinstagramFeed** - Home feed with posts and live streams
- **MinstagramDiscover** - Trending content discovery
- **MinstagramUpload** - Post creation interface
- **MinstagramProfile** - User profile and statistics
- **MinstagramLiveView** - Live stream viewer with chat
- **MinstagramLiveStreams** - List of active live streams

### Styling
- Responsive design optimized for phone interface
- Instagram-inspired color scheme and gradients
- Smooth animations and transitions
- Dark mode support
- Consistent with existing phone app styling

## 🔧 Configuration

### Customization Options
- **Verification System**: Modify `isUserVerified()` function
- **Post Limits**: Adjust caption length, media size limits
- **Live Stream Features**: Enable/disable reactions, chat
- **UI Theming**: Modify LESS variables for custom colors

### Performance Settings
- **Post Pagination**: Currently loads 50 most recent posts
- **Live Stream Cleanup**: Automatic cleanup on disconnect
- **Database Optimization**: Indexed fields for fast queries

## 🎭 RP Integration Ideas

### Enhanced Features
- **Location Tagging**: Auto-tag posts with current location
- **Faction Integration**: Special accounts for businesses/orgs  
- **Event Posting**: Promote server events through posts
- **Job Integration**: Photographers, social media managers
- **Economy Integration**: Sponsored posts, influencer payments

### Moderation
- **Report System**: Flag inappropriate content
- **Admin Controls**: Manage posts and users
- **Auto-moderation**: Filter inappropriate content
- **Verification Management**: Control blue checkmarks

## 📞 Support

For issues or suggestions:
1. Check the server console for `[MINSTAGRAM]` logs
2. Verify database connections and table creation
3. Ensure all TypeScript types are properly resolved
4. Test with CEF.test = true for development mode

## 🔄 Updates & Maintenance

### Regular Tasks
- Clean up old live stream records
- Monitor database size and performance
- Update UI for new features
- Backup user content regularly

### Version History
- **v1.0.0** - Initial release with core features
- Full CRUD operations for posts, likes, comments
- Live streaming with real-time chat
- Complete UI implementation
- Server command integration

---

**Built for RAGE:MP** | **RP-Focused** | **Production-Ready**
