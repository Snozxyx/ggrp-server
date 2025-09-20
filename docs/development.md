## May be something has already fixed or implemented so dont overdo it

## Design Overlook 
![alt text](image.png)
![alt text](image-1.png)
![alt text](image-2.png)

This is the design idea for the loading , persoage , character creation page


# Phoneplan.md
CHECK(/phone.md) for more detail

## Manage Faction Rank Rights (tablet.ts)**


- New features:
- 'tablet:getFractionRanks' — get a list of faction ranks
- 'tablet:getRankRights' — check the rights of a
specific rank - 'tablet:setRankRights' — configure rank rights
- 'tablet:getAllFractionRights' — list of all available rights with names
- Security improvements:
- Typed access to faction data
- Function 'getFractionRightName' for localization of rights
names - **Interface**:
- Added icons ('checkmark.svg', 'close.svg')
- Adaptive styles and scroll bar
- Fallback mechanism for displaying rights in case of server

errors ---

**🚨 Fix for the impound lot**
- Key changes:
- Added a check for the physical presence of vehicles in 'onParkingFine'
- Location validation when ordering vehicles
- Reworked the logic of vehicle detection taking into account the 'dimension' parameter
- Result:
- Players see the current status of vehicles (in the impound lot/nearby)
- Ability to release vehicles without teleportation in visual presence
- Fixed a bug with a helicopter displayed incorrectly

---

💳 Corrections
in bank transfers - Client part:
- Validation of card number and amount
fields - Input handlers with data
masks - Instant update of balance and transaction
- **Server part**:
- Verification of the recipient's card number
- Blocking transfers to oneself
- Improved error handling (HTTP codes)
- **Notifications**:
- Informative messages for the sender and recipient
- Localized error

texts ---

✨ UI/UX improvements
1. Rangs.tsx component:
- Interactive rights table with toggle switches
- 'hasRight' method for checking available rights
- Visual indication of active rights (icons + color accents)
2. Data optimization:
- Automatic initialization of the rights array for new ranks
- Caching of rights names for quick display
3. Styles:
- Adaptive layout for mobile devices
- Custom scrollbar
- Animations of switching rights

**🚀 Final list of changes**

---

🔧 Bug fixes and stability
- Handling of exchanges:
- Added checks for 'null' for 'itemsToExchange' in all functions:
- 'forceCloseExchange'
- 'exchangeMoneyItems'
- 'checkInventoryWeight'
- 'finishExchange'
- 'closeExchangeIfExists'
- Check for 'player', 'player.user', 'player.user.exchangeData' before operations.
- Fixed bug 'Cannot read property 'itemsToExchange' of null'.
- Improved error handling in the 'removeEntity' method.

Fixes - "Invalid native call" error in Faction
Rights Management Added:
• Strict validation of data types for rank rights
• Conversion of values via Number() for compatibility
• Protection mechanisms (try-catch, null/undefined checks)
• Improved initialization of rank
editor states
- Problems with parsing JSON data
Implemented:
• Error handling in all JSON getters
• Protection against empty strings and broken data
• Automatic recovery in case of parsing errors
• Advanced logging for diagnostics

System localization
- Full Russification of system logs
• New prefixes: [INFO], [ERROR], [SUCCESS], etc.
• Translation of messages in key modules:
- [SERVER] — launch
information - [MINING] — resource
extraction events - [AGENCY] — real estate operations
• Grammatical changes in interface

texts Technical improvements
- Unified handling of access
rights • New system for converting
faction rights • Optimized database queries
• Automatic defaults

- Faulty data
tolerance • Protective wrappers for hazardous operations
• Crash recovery
• Unified exception

handling mechanism Resolved issues
- Server crashes due to database data errors
- Incorrect display of access
rights - Crashes when parsing JSON
- English-language messages in system logs

🌦️ Changes in the weather system
- Added an interactive weather widget to the phone
- Completely redesigned the page with the weather
forecast - Improved visualization of meteorological data

🐞 Fixed bugs
- Fixed critical errors in the message
system - Fixed problems with memory
leakage - Improved stability of all systems

---

🚗 Car and house
hacking system - **Full mechanic rework**:
- Created a separate 'unlockVehicle' function for cars
- Added checks: number of lockpicks, anti-theft system
- Improved error handling + successful hacking animation
- **New features**:
- Direct use of lockpicks from inventory (ID: 813)
- Auto search for the nearest car
- "Pick the lock" item in the context menu
- **Minigame improvement**:
- Increased success range (0.4 → 0.6)
- Reduced lock pick breakage (20% → 10%)
- Added game

⚖️ activity check Handcuff Twist System
- **New animation**:
- Realistic 'mp_arresting' and 'mp_arrest_paired'
movements - Synchronization between players
- **Breakdown functionality**:
- Method 'arrestTarget' in the User
class - Checks: distance, presence of handcuffs
- Auto-handcuffing after 3 seconds
- **Integration into the interface**:
- "Break" item in the interaction
menu - Saving animation until handcuffs
Update description:

I. Operations with catalogs
- Catalog copying:
- Replaced superficial copy with deep copy via 'JSON.parse(JSON.stringify(q.catalog))'
- Added saving business to the DB via 'item.save()'
- Implemented updating business data in server memory via 'business.loadItem(item)'
- Changed notification to *'Catalog copied and saved'*
- Added error handling when saving

- Directory cleanup:
- Added saving business to the database after cleaning
- Implemented updating data in server
memory - Changed the notification to *"Directory cleaned and saved"*
- Added error handling when cleaning

> Now directory operations are guaranteed to be saved in the database and synchronized with the server.


---
II. Visual improvements
- Phone model:
- Changed the logic of checking the status of the phone: 'phoneOpened' → 'gui.currentGui === 'phone''
- Added check '!mp.players.local.isInAnyVehicle(true)' to hide the phone in transport
- Optimized the structure of conditions for readability

- Donation currency:
- The sign '$' was replaced with '(D)' in the interfaces:
- List of products (cost/quantity)
- Product description (unit price)
- Editing menu (current/base/max. cost)
> *Changes apply only to businesses with the 'donate' flag.*

---

III.

- Implemented the 'escortTarget' function in the 'User' class with special animations for prisoners
- Added the 'Escort'* item in the interaction
menu - Registered the ''escort'' client event in ''interact.ts'
- Adjusted positions for escort
animations
- Prisoner clothing:
- Fixed missing body parts (arms)
- Added gender-specific robes (orange)
- Implemented random selection of clothing options when synchronizing

---

IV. Critical fixes
- ATM PIN code:
- Added detailed client-server
logging - Created 'atm:pin:check' handler based on the request-response
principle - Implemented 'atm:pin:check:result' handler on the
client - Retained compatibility with existing code

- Execution errors:
- Fixed 'ReferenceError: escortTarget is not defined'
- Removed duplicate global functions 'escortTarget'/'setFollowTarget'
- Added comments for developers about prohibiting duplication

- JSON-parsing:
- Added error handling in 'DressEntity' and 'JobDressEntity'

---
3. Faction Permissions System
Fixed modules:
• Doors (doors.ts) → Law FRACTION_RIGHTS. DOORS
• Garage (fraction.garages.ts) → Right FRACTION_RIGHTS. VEHICLES
• Warehouse (chest.ts) → Right FRACTION_RIGHTS. STORAGE
Localization:
• Added no_rights_to_control keys no_rights_to_manage for 40+ languages
Faction leaders get full access automatically
Fixing interface bugs
Input fields no longer show 0:
• Inventory: value={state.money || ""}
• Cryptocurrency: value={state.cryptoInputValue ?? ""}
Optimized handling of empty values
