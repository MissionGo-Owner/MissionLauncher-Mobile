
import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Button, TextInput, Image, TouchableOpacity, Modal, Platform } from 'react-native';
import axios from 'axios';
import * as Linking from 'expo-linking';

export default function App() {
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState([]);
  const [mode, setMode] = useState('friendly');
  const [showWizard, setShowWizard] = useState(false);
  const [greeting, setGreeting] = useState('');
  useEffect(()=>{
    // fetch greeting from local proxy if present
    axios.get('http://localhost:3000/api/ai_greeting').then(r=>{
      if(r.data && r.data.prompt) setGreeting(r.data.prompt);
    }).catch(()=>{ /* ignore */ });
  },[]);
  const send = async () => {
    if(!prompt) return;
    setMessages(m=>[...m, {from:'you', text:prompt}]);
    setPrompt('');
    try{
      const body = { model: 'gpt-4o-mini', messages: [{role:'user', content: prompt}], max_tokens: 800 };
      const r = await axios.post('http://localhost:3000/api/openai', body, { headers: {'Content-Type':'application/json','x-mission-preset': mode} });
      const text = r.data?.choices?.[0]?.message?.content || JSON.stringify(r.data);
      setMessages(m=>[...m, {from:'ai', text}]);
    }catch(e){
      setMessages(m=>[...m, {from:'ai', text: 'Error: '+ (e.message || e)}]);
    }
  }
  return (
    <View style={styles.container}>
      <Image source={require('./assets/logo.png')} style={{width:96,height:96,marginBottom:8}} />
      <Text style={styles.title}>MissionLauncher (Mobile) - v1.0.3r</Text>
      <Text style={styles.subtitle}>{greeting}</Text>

      <View style={{flexDirection:'row', marginTop:12}}>
        <TouchableOpacity style={styles.modeButton} onPress={()=>setMode('friendly')}><Text>Friendly</Text></TouchableOpacity>
        <TouchableOpacity style={styles.modeButton} onPress={()=>setMode('focus')}><Text>Focus</Text></TouchableOpacity>
        <TouchableOpacity style={styles.modeButton} onPress={()=>setMode('game')}><Text>Game</Text></TouchableOpacity>
      </View>

      <View style={{flex:1, width:'100%', marginTop:16}}>
        {messages.map((m,i)=><View key={i} style={{marginBottom:8}}><Text style={{color:'#ddd'}}>{m.from}: {m.text}</Text></View>)}
      </View>

      <View style={{flexDirection:'row', width:'100%', alignItems:'center'}}>
        <TextInput value={prompt} onChangeText={setPrompt} placeholder="Ask AI..." style={styles.input} />
        <Button title="Send" onPress={send} />
      </View>

      <View style={{marginTop:12, width:'100%'}}>
        <Button title="Re-run Setup Wizard" onPress={()=>setShowWizard(true)} />
        <Button title="Open GitHub Repo" onPress={()=>Linking.openURL('https://github.com/your-username/missionlauncher-mobile')} />
      </View>

      <Modal visible={showWizard} animationType="slide">
        <View style={{flex:1, padding:20, backgroundColor:'#fff'}}>
          <Text style={{fontSize:20, marginBottom:12}}>Setup Wizard (Fluent style)</Text>
          <Text>Language: English (default)</Text>
          <Text>Style:</Text>
          <Button title="MeeGo inspired" onPress={()=>{ setShowWizard(false); }} />
          <Button title="Pixel experience" onPress={()=>{ setShowWizard(false); }} />
          <Button title="MissionStyle" onPress={()=>{ setShowWizard(false); }} />
          <View style={{marginTop:20}}>
            <Button title="Finish" onPress={()=>setShowWizard(false)} />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, alignItems:'center', padding:20, paddingTop:60, backgroundColor:'#031526' },
  title: { color:'#e6f7ff', fontSize:18, fontWeight:'bold' },
  subtitle: { color:'#9fd6ff', marginTop:6, textAlign:'center' },
  input: { backgroundColor:'#fff', flex:1, padding:10, borderRadius:8, marginRight:8 },
  modeButton: { padding:8, backgroundColor:'#072a35', marginRight:8, borderRadius:8 }
});
