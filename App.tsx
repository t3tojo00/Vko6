import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from 'react-native';
import { CameraView,useCameraPermissions } from 'expo-camera';
import { useState } from 'react';
export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [t,setT] = useState('Empty')
  if (!permission) {
    // Camera permissions are still loading.
    return <View />;
  }
  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      
      <View style={styles.container}>

        <Text style={styles.message}>We need your permission to show the camera</Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    );
  }
  return (

    <View style={styles.container}>

      <CameraView facing={'back'} style ={styles.camera} barcodeScannerSettings={{barcodeTypes:['ean8','ean13']}}
      onBarcodeScanned={
        ({data}) =>{
          setT(data);
                }
      }
      />
      <Text>Current Barcode is:</Text>
      <Text style={styles.message}>{t}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  message: {
    textAlign: 'center',
    paddingBottom: 50,
  },
  camera:{
    flex:1,
    width:350,
    height:200,
  }
});
