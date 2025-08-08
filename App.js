import { StyleSheet, Text, View, Pressable,Image} from 'react-native';
import casual_dog from './assets/imagens/casual_dog.png';
import Google from './assets/imagens/Google.png';

export default function App() {
  return (
    <View style={styles.container}>
  
      <Image
        source={ casual_dog }
        style={{ width: 280, height: 230 }}
      />
      
      <View style={{ alignItems: 'center', marginTop: 20 }}> 
      <Text style={{ fontSize: 35, marginTop: 10,  }}>Ótimo dia!</Text>
      <Text style={{ fontSize: 16, marginTop: 5 }}>Como deseja acessar?</Text>
     </View>
     <View>
      <Pressable
        style={({ pressed }) => [
          {
            backgroundColor: pressed ? '#ddd' : '#05fa57',
            padding: 10,
            borderRadius: 5,
            marginTop: 20,
          },
        ]}
        onPress={() => alert('Acessado')}
      >
        
        <Image
          source={ Google }
          style={{ width: 35, height: 39, position: 'absolute', left: 10 }}
        />
       
        <Text style={{ marginLeft:50, fontSize: 18 , color:'#fff'}}>Acessar com o Google</Text>
      </Pressable>
      </View>
      <View>
      <Pressable
        style={({ pressed }) => [
          {
            backgroundColor: pressed ? '#ddd' : '#fff',
            padding: 10,
            borderColor: '#05fa57',
            borderWidth: 2,
            borderRadius: 5,
            marginTop: 10,
          },
        ]}
        onPress={() => alert('Acessado')}
      >

        <Text style={{ fontSize: 18, marginLeft:60,marginRight:60,}}>Outras opções</Text>
      </Pressable>
      </View>
    </View>             
)}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },

});
