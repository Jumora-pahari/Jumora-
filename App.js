import React, { useState } from "react";
import { SafeAreaView, View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, StatusBar } from "react-native";

const communities = ["Chakma", "Marma", "Tripura", "Tanchangya", "Rakhine", "Other Indigenous community"];
const districts = ["Rangamati", "Bandarban", "Khagrachhari", "Other"];

export default function App() {
  const [mode, setMode] = useState("signup");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [community, setCommunity] = useState("Chakma");
  const [district, setDistrict] = useState("Rangamati");
  const [notice, setNotice] = useState("");

  const submit = () => {
    if (!email.trim() || !password.trim() || (mode === "signup" && !name.trim())) {
      setNotice("Please complete the required fields.");
      return;
    }
    setNotice("Your form is ready. Secure account creation will be connected in the next backend step.");
  };

  const Field = ({label, value, onChangeText, placeholder, secureTextEntry=false, keyboardType="default"}) => (
    <View style={styles.fieldWrap}>
      <Text style={styles.label}>{label}</Text>
      <TextInput value={value} onChangeText={onChangeText} placeholder={placeholder}
        placeholderTextColor="#8E829F" secureTextEntry={secureTextEntry} keyboardType={keyboardType}
        autoCapitalize="none" style={styles.input}/>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#171126"/>
      <ScrollView contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled">
        <View style={styles.top}>
          <View>
            <Text style={styles.logo}>JUMORA</Text>
            <Text style={styles.tagline}>WHERE ROOTS MEET NEW VIBES.</Text>
          </View>
          <View style={styles.symbol}><Text style={styles.symbolText}>✦</Text></View>
        </View>

        <View style={styles.hero}>
          <Text style={styles.kicker}>A COMMUNITY THAT FEELS LIKE HOME</Text>
          <Text style={styles.title}>{mode === "signup" ? "Your story starts\nin the hills." : "Welcome\nback."}</Text>
          <Text style={styles.description}>Meet people, share your world, and build meaningful connections — with respect for every community.</Text>
          <View style={styles.weave}><View style={styles.weaveLine}/><Text style={styles.weaveMark}>◇  ◈  ◇  ◈  ◇</Text><View style={styles.weaveLine}/></View>
        </View>

        <View style={styles.panel}>
          <View style={styles.switchRow}>
            <TouchableOpacity onPress={() => {setMode("signup");setNotice("");}} style={[styles.switch, mode==="signup" && styles.switchActive]}>
              <Text style={[styles.switchText, mode==="signup" && styles.switchTextActive]}>Create account</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => {setMode("login");setNotice("");}} style={[styles.switch, mode==="login" && styles.switchActive]}>
              <Text style={[styles.switchText, mode==="login" && styles.switchTextActive]}>Log in</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.formTitle}>{mode === "signup" ? "Join JUMORA" : "Good to see you again"}</Text>
          <Text style={styles.formHint}>{mode === "signup" ? "Create your account to get started." : "Enter your details to continue."}</Text>

          {mode === "signup" && <Field label="YOUR NAME" value={name} onChangeText={setName} placeholder="How should we call you?"/>}
          <Field label="EMAIL ADDRESS" value={email} onChangeText={setEmail} placeholder="you@example.com" keyboardType="email-address"/>
          <Field label="PASSWORD" value={password} onChangeText={setPassword} placeholder="At least 8 characters" secureTextEntry/>

          {mode === "signup" && <>
            <Text style={styles.label}>COMMUNITY</Text>
            <View style={styles.chips}>{communities.map(c=><TouchableOpacity key={c} onPress={()=>setCommunity(c)} style={[styles.chip,community===c && styles.chipActive]}><Text style={[styles.chipText,community===c && styles.chipTextActive]}>{c}</Text></TouchableOpacity>)}</View>
            <Text style={[styles.label,{marginTop:16}]}>DISTRICT</Text>
            <View style={styles.chips}>{districts.map(d=><TouchableOpacity key={d} onPress={()=>setDistrict(d)} style={[styles.chip,district===d && styles.chipActive]}><Text style={[styles.chipText,district===d && styles.chipTextActive]}>{d}</Text></TouchableOpacity>)}</View>
          </>}

          <TouchableOpacity style={styles.primary} onPress={submit}><Text style={styles.primaryText}>{mode==="signup" ? "Create my account" : "Log in"}  →</Text></TouchableOpacity>
          {!!notice && <Text style={styles.notice}>{notice}</Text>}
          <Text style={styles.terms}>By continuing, you agree to treat every member with respect. JUMORA is intended for adults aged 18+.</Text>
        </View>

        <Text style={styles.footer}>ROOTED IN CULTURE. OPEN TO CONNECTION.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
 safe:{flex:1,backgroundColor:"#171126"},
 page:{width:"100%",maxWidth:620,alignSelf:"center",paddingHorizontal:22,paddingTop:18,paddingBottom:26},
 top:{flexDirection:"row",justifyContent:"space-between",alignItems:"center"},
 logo:{color:"#FFF7FF",fontSize:25,fontWeight:"900",letterSpacing:4},
 tagline:{color:"#C5B4D1",fontSize:9,letterSpacing:1.5,marginTop:5},
 symbol:{width:43,height:43,borderRadius:15,backgroundColor:"#332544",borderWidth:1,borderColor:"#795A88",alignItems:"center",justifyContent:"center"},
 symbolText:{color:"#F0B7D8",fontSize:24},
 hero:{paddingTop:36,paddingBottom:22},
 kicker:{color:"#DFA8D0",fontSize:9,fontWeight:"800",letterSpacing:2},
 title:{color:"#FFF8FF",fontSize:43,lineHeight:47,fontWeight:"900",marginTop:13},
 description:{color:"#BEB1C9",fontSize:13,lineHeight:21,marginTop:12,maxWidth:420},
 weave:{flexDirection:"row",alignItems:"center",marginTop:23},
 weaveLine:{height:1,backgroundColor:"#5B4567",flex:1},
 weaveMark:{color:"#D59BC6",fontSize:12,letterSpacing:4,marginHorizontal:12},
 panel:{backgroundColor:"#241B33",borderWidth:1,borderColor:"#4A3858",borderRadius:23,padding:19},
 switchRow:{flexDirection:"row",backgroundColor:"#191326",borderRadius:13,padding:4},
 switch:{flex:1,alignItems:"center",paddingVertical:11,borderRadius:10},
 switchActive:{backgroundColor:"#493453"},
 switchText:{color:"#A99BB5",fontSize:12,fontWeight:"700"},
 switchTextActive:{color:"#FFEFFF"},
 formTitle:{color:"#FFF8FF",fontSize:21,fontWeight:"800",marginTop:22},
 formHint:{color:"#B9ADC4",fontSize:12,marginTop:5,marginBottom:18},
 fieldWrap:{marginBottom:14},
 label:{color:"#D9B3D1",fontSize:9,fontWeight:"800",letterSpacing:1.5,marginBottom:7},
 input:{height:48,borderWidth:1,borderColor:"#51405F",borderRadius:12,paddingHorizontal:13,color:"#FFF7FF",backgroundColor:"#1C1529",fontSize:13},
 chips:{flexDirection:"row",flexWrap:"wrap",gap:7,marginTop:2},
 chip:{borderWidth:1,borderColor:"#554261",borderRadius:20,paddingVertical:8,paddingHorizontal:11,backgroundColor:"#1D162A"},
 chipActive:{backgroundColor:"#654465",borderColor:"#D69BC6"},
 chipText:{color:"#C3B4CC",fontSize:10},
 chipTextActive:{color:"#FFF5FF",fontWeight:"800"},
 primary:{backgroundColor:"#D99BC7",borderRadius:13,alignItems:"center",paddingVertical:15,marginTop:23},
 primaryText:{color:"#24152A",fontSize:13,fontWeight:"900"},
 notice:{color:"#F2C6E2",fontSize:11,lineHeight:17,marginTop:12,textAlign:"center"},
 terms:{color:"#91859D",fontSize:10,lineHeight:16,textAlign:"center",marginTop:16},
 footer:{color:"#82768D",fontSize:9,letterSpacing:1.3,textAlign:"center",marginTop:20}
});
