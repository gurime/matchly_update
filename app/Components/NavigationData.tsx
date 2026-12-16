import { NavMenuItem } from "../utils/Types";


export const navMenuItems: NavMenuItem[] = [



{
id: "discover",
label: "Discover",
sections: [
{
id: "people",
label: "Discover People",
links: [
{ label: "For You", href: "/discover/for-you" },
{ label: "New Members", href: "/discover/new" },
{ label: "Nearby", href: "/discover/nearby" },
{ label: "Online Now", href: "/discover/online" },
],
},
{
id: "search",
label: "Find Matches",
links: [
{ label: "Advanced Search", href: "/discover/search" },
],
},
],
},



{
id: "community",
label: "Community",
sections: [
{
id: "groups",
label: "Dating Groups",
links: [
{ label: "Explore Groups", href: "/community/groups" },
{ label: "Suggested Groups", href: "/community/groups/suggested" },
{ label: "My Groups", href: "/community/groups/my-groups" },
{ label: "Group Invitations", href: "/community/groups/invitations" },
{ label: "Create a Group", href: "/community/groups/create" },
],
},
{
id: "communities",
label: "Communities",
links: [
{ label: "Explore Communities", href: "/community/explore" },
{ label: "Recommended for You", href: "/community/recommended" },
{ label: "Featured Communities", href: "/community/featured" },
{ label: "Trending Communities", href: "/community/trending" },
{ label: "New Communities", href: "/community/new" },
{ label: "Browse by Interest", href: "/community/interests" },
{ label: "Dating & Relationships", href: "/community/dating" },
{ label: "LGBTQ+ Communities", href: "/community/lgbtq" },
{ label: "Lifestyle Communities", href: "/community/lifestyle" },
{ label: "Local Communities", href: "/community/local" },
{ label: "My Communities", href: "/community/my-communities" },
{ label: "Create a Community", href: "/community/create" },
],
},
{
id: "activities",
label: "Social Activities",
links: [
{ label: "Explore Events", href: "/community/events" },
{ label: "My Events", href: "/community/events/my-events" },
{ label: "Discussions", href: "/community/discussions" },
{ label: "Meetups", href: "/community/meetups" },
],
},
],
},



{
id: "guided-dating",
label: "Guided Dating",
sections: [
{
id: "journey",
label: "My Dating Journey",
links: [
{ label: "My Journey", href: "/journey" },
],
},
{
id: "coaching",
label: "Dating Coaches",
links: [
{ label: "Find a Coach", href: "/coaches" },
{ label: "My Coach", href: "/coaches/my-coach" },
],
},
],
},


{
id: "messages",
label: "Messages",
sections: [
{
id: "conversations",
label: "Conversations",
links: [
{ label: "Inbox", href: "/messages/inbox" },
{ label: "Sent", href: "/messages/sent" },
{ label: "Archived", href: "/messages/archived" },
],
},
{
id: "requests",
label: "Message Requests",
links: [
{ label: "Requests", href: "/messages/requests" },
],
},
],
},

{
id: "profile",
label: "Profile",
sections: [
{
id: "my-profile",
label: "My Profile",
links: [
{ label: "View Profile", href: "/profile/me" },
{ label: "Edit Profile", href: "/profile/edit" },
{ label: "Photos", href: "/profile/photos" },
],
},
{
id: "settings",
label: "Settings",
links: [
{ label: "Account", href: "/profile/settings/account" },
{ label: "Privacy", href: "/profile/settings/privacy" },
{ label: "Notifications", href: "/profile/settings/notifications" },
{ label: "Blocked Users", href: "/profile/settings/blocked" },
],
},
],
},
];

