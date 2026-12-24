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
{ label: "Advanced Search", href: "/discover/search", premium: true },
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
{ label: "Create a Group", href: "/community/groups/create", premium: true },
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
id: "articles",
label: "Dating Articles",
sections: [
{
id: "discover-articles",
label: "Explore Content",
links: [
{ label: "Explore Articles", href: "/articles" },
{ label: "Popular Articles", href: "/articles/popular" },
{ label: "Articles by Coaches", href: "/articles/coaches" },
],
},
{
id: "my-articles",
label: "My Reading",
links: [
{ label: "Saved Articles", href: "/articles/saved" },
],
},
{
id: "premium-articles",
label: "Exclusive Content",
links: [
{ label: "Premium Articles", href: "/articles/premium", premium: true },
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
{ label: "Relationship Milestones", href: "/journey/milestones" },
{ label: "Relationship Goals", href: "/journey/goals" },
// Kept unlocked so free users can view the funded dates showcase
{ label: "Date Perks & Rewards", href: "/date-perks" },
],
},
{
id: "coaching",
label: "Dating Coaching",
links: [
{ label: "Find a Coach", href: "/coaches", premium: true },
{ label: "My Coach", href: "/coaches/my-coach", premium: true },
],
},
{
id: "couples",
label: "For Couples",
links: [
{ label: "Our Space", href: "/couples", premium: true },
{ label: "Our Journey", href: "/couples/journey", premium: true },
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