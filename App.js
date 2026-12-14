import React, { useMemo, useState } from "react";
import {
  SafeAreaView, ScrollView, View, Text, StyleSheet,
  TouchableOpacity, TextInput, StatusBar
} from "react-native";

const people = [
  { name: "Maya", age: 20, district: "Rangamati", community: "Chakma", emoji: "🌸", bio: "Music, mountains & sunsets." },
  { name: "Rai", age: 22, district: "Bandarban", community: "Marma", emoji: "🌿", bio: "Coffee, photography & quiet roads." },
  { name: "Nila", age: 21, district: "Khagrachhari", community: "Tripura", emoji: "🌙", bio: "Books, art & late-night talks." }
];

const tabs = ["Discover", "Likes", "Chat", "Profile"];

export default function App() {
  const [activeTab, setActiveTab] = useState("Discover");
  const [liked, setLiked] = useState([]);
  const [search, setSearch] = useState("");

  const visiblePeople = useMemo(() => people.filter(p =>
    `${p.name} ${p.district} ${p.community}`.toLowerCase().includes(search.toLowerCase())
  ), [search]);

  const toggleLike = (name) => {
    setLiked(current => current.includes(name)
      ? current.filter(item => item !== name)
      : [...current, name]);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#171126" />
      <View style={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>JUMORA</Text>
            <Text style={styles.tagline}>Where Roots Meet New Vibes.</Text>
          </View>
          <View style={styles.headerMark}><Text style={styles.headerMarkText}>✦</Text></View>
        </View>

        <View style={styles.welcome}>
          <Text style={styles.eyebrow}>YOUR COMMUNITY, YOUR CONNECTION</Text>
          <Text style={styles.heading}>Find your kind of{"\n"}connection.</Text>
          <Text style={styles.subheading}>A space inspired by the people, places and cultures of the hills.</Text>
        </View>

        <View style={styles.searchWrap}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search name, district or community"
            placeholderTextColor="#9A91AA"
            style={styles.search}
          />
        </View>

        <View style={styles.sectionHead}>
          <Text style={styles.sectionTitle}>{activeTab === "Likes" ? "Your likes" : "People to discover"}</Text>
          <Text style={styles.count}>{activeTab === "Likes" ? liked.length : visiblePeople.length} PEOPLE</Text>
        </View>

        <ScrollView style={styles.scroll} contentContainerStyle={styles.cards} showsVerticalScrollIndicator={false}>
          {activeTab === "Discover" && visiblePeople.map(person => (
            <View key={person.name} style={styles.card}>
              <View style={styles.avatar}><Text style={styles.avatarEmoji}>{person.emoji}</Text></View>
              <View style={styles.personInfo}>
                <Text style={styles.personName}>{person.name}, {person.age}</Text>
                <Text style={styles.meta}>{person.community} · {person.district}</Text>
                <Text style={styles.bio}>{person.bio}</Text>
              </View>
              <TouchableOpacity onPress={() => toggleLike(person.name)} style={[styles.likeButton, liked.includes(person.name) && styles.liked]}>
                <Text style={styles.heart}>{liked.includes(person.name) ? "♥" : "♡"}</Text>
              </TouchableOpacity>
            </View>
          ))}

          {activeTab === "Likes" && people.filter(p => liked.includes(p.name)).map(person => (
            <View key={person.name} style={styles.card}>
              <View style={styles.avatar}><Text style={styles.avatarEmoji}>{person.emoji}</Text></View>
              <View style={styles.personInfo}>
                <Text style={styles.personName}>{person.name}, {person.age}</Text>
                <Text style={styles.meta}>{person.community} · {person.district}</Text>
                <Text style={styles.bio}>{person.bio}</Text>
              </View>
              <TouchableOpacity onPress={() => toggleLike(person.name)} style={[styles.likeButton, styles.liked]}>
                <Text style={styles.heart}>♥</Text>
              </TouchableOpacity>
            </View>
          ))}

          {activeTab === "Chat" && <View style={styles.empty}><Text style={styles.emptyIcon}>💬</Text><Text style={styles.emptyTitle}>Your conversations start here</Text><Text style={styles.emptyText}>When you connect with someone, your chats will appear here.</Text></View>}
          {activeTab === "Profile" && <View style={styles.empty}><Text style={styles.emptyIcon}>✦</Text><Text style={styles.emptyTitle}>Your JUMORA profile</Text><Text style={styles.emptyText}>Profile setup will be added in the next development step.</Text></View>}
          {activeTab === "Discover" && visiblePeople.length === 0 && <Text style={styles.emptyText}>No profiles match your search.</Text>}
          {activeTab === "Likes" && liked.length === 0 && <View style={styles.empty}><Text style={styles.emptyIcon}>♡</Text><Text style={styles.emptyTitle}>No likes yet</Text><Text style={styles.emptyText}>Tap the heart on a profile you like.</Text></View>}
        </ScrollView>

        <View style={styles.nav}>
          {tabs.map(tab => (
            <TouchableOpacity key={tab} onPress={() => setActiveTab(tab)} style={styles.navItem}>
              <Text style={[styles.navIcon, activeTab === tab && styles.navActive]}>{({Discover:"⌕", Likes:"♡", Chat:"▤", Profile:"◉"})[tab]}</Text>
              <Text style={[styles.navLabel, activeTab === tab && styles.navActive]}>{tab}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <Text style={styles.footer}>18+ ONLY  ·  BUILT WITH RESPECT FOR HILL COMMUNITIES</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#171126" },
  container: { flex: 1, width: "100%", maxWidth: 760, alignSelf: "center", paddingHorizontal: 20, paddingTop: 12 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 12 },
  logo: { color: "#F5EFFF", fontSize: 25, fontWeight: "900", letterSpacing: 4 },
  tagline: { color: "#B9AFCB", fontSize: 11, marginTop: 3, letterSpacing: 0.5 },
  headerMark: { width: 42, height: 42, borderRadius: 15, backgroundColor: "#33264A", alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: "#70558B" },
  headerMarkText: { color: "#E9B6D7", fontSize: 24 },
  welcome: { paddingTop: 22, paddingBottom: 18 },
  eyebrow: { color: "#D79BC6", fontSize: 10, fontWeight: "800", letterSpacing: 2 },
  heading: { color: "#FFF9FF", fontSize: 34, lineHeight: 39, fontWeight: "800", marginTop: 12 },
  subheading: { color: "#B9AFCB", fontSize: 13, lineHeight: 20, marginTop: 9, maxWidth: 340 },
  searchWrap: { flexDirection: "row", alignItems: "center", backgroundColor: "#251C35", borderWidth: 1, borderColor: "#443455", borderRadius: 15, paddingHorizontal: 14, marginBottom: 23 },
  searchIcon: { color: "#D5A4CA", fontSize: 25, marginRight: 8 },
  search: { flex: 1, height: 48, color: "#FFF", fontSize: 13, outlineStyle: "none" },
  sectionHead: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  sectionTitle: { color: "#F8F0FF", fontSize: 17, fontWeight: "800" },
  count: { color: "#B69BBF", fontSize: 9, letterSpacing: 1.5, fontWeight: "700" },
  scroll: { flex: 1 },
  cards: { paddingBottom: 12 },
  card: { flexDirection: "row", alignItems: "center", backgroundColor: "#251C35", borderRadius: 19, borderWidth: 1, borderColor: "#40314F", padding: 13, marginBottom: 11 },
  avatar: { width: 58, height: 58, borderRadius: 18, backgroundColor: "#463251", alignItems: "center", justifyContent: "center" },
  avatarEmoji: { fontSize: 28 },
  personInfo: { flex: 1, marginLeft: 13 },
  personName: { color: "#FFF7FF", fontSize: 16, fontWeight: "800" },
  meta: { color: "#D39CC8", fontSize: 11, marginTop: 3 },
  bio: { color: "#B9AFCB", fontSize: 11, marginTop: 6 },
  likeButton: { width: 39, height: 39, borderRadius: 14, backgroundColor: "#392A49", alignItems: "center", justifyContent: "center", marginLeft: 8 },
  liked: { backgroundColor: "#713D68" },
  heart: { color: "#F4B5D9", fontSize: 24 },
  empty: { alignItems: "center", justifyContent: "center", paddingVertical: 50, paddingHorizontal: 20 },
  emptyIcon: { fontSize: 36, color: "#E9B6D7" },
  emptyTitle: { color: "#FFF7FF", fontSize: 17, fontWeight: "800", marginTop: 12, textAlign: "center" },
  emptyText: { color: "#B9AFCB", fontSize: 12, lineHeight: 19, marginTop: 7, textAlign: "center" },
  nav: { flexDirection: "row", justifyContent: "space-around", backgroundColor: "#241B33", borderWidth: 1, borderColor: "#453451", borderRadius: 18, paddingVertical: 10, marginTop: 8 },
  navItem: { alignItems: "center", minWidth: 55 },
  navIcon: { color: "#8F829F", fontSize: 21 },
  navLabel: { color: "#8F829F", fontSize: 9, marginTop: 3 },
  navActive: { color: "#F0B6D9", fontWeight: "800" },
  footer: { color: "#756B83", fontSize: 8, textAlign: "center", letterSpacing: 1, paddingVertical: 9 }
});
