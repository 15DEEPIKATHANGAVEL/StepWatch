import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View, TouchableOpacity, Modal, Image } from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { WebView } from 'react-native-webview';
import { Picker } from '@react-native-picker/picker';

const Exercise = ({ navigation }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [currentVideoUrl, setCurrentVideoUrl] = useState('');
  const [selectedExercise, setSelectedExercise] = useState('fall_prevention');

  const exercises = [
    {
      id: 'fall_prevention',
      title: 'Fall Prevention',
      step: 'With the feet together or as close as you can and the hands can float down by the sides as you breathe...',
      videoUrl: 'https://youtu.be/vmwmH7YULhE?si=2J4YMsvC8YV3LE61',
      thumbnailUrl: 'https://img.youtube.com/vi/vmwmH7YULhE/0.jpg',
    },
    {
      id: 'warm_up',
      title: 'Warm Up',
      step: 'Stretch. We\'ll begin with the feet together or as close as you can. Hands by the sides as you breathe in...',
      videoUrl: 'https://youtu.be/a5A6XNa8opg?si=Zc7q5_SDM2hlT-lG',
      thumbnailUrl: 'https://img.youtube.com/vi/a5A6XNa8opg/0.jpg',
    },
    {
      id: 'parkinsons',
      title: 'Parkinson\'s Disease',
      step: 'We\'ll begin with the feet together. The hands can come to the lower abdomen and...',
      videoUrl: 'https://www.youtube.com/live/3NpMyTnvl6M?si=CGmvu0lx85ngZSU_',
      thumbnailUrl: 'https://img.youtube.com/vi/3NpMyTnvl6M/maxresdefault.jpg',
    },
    {
      id: 'arthritis',
      title: 'Arthritis',
      step: 'Start off with the joint circle routine. Hold on to a table, chair, or a friend if needed...',
      videoUrl: 'https://youtu.be/TLOFb2y16F8?si=htgk669VwYRwZEm2',
      thumbnailUrl: 'https://img.youtube.com/vi/TLOFb2y16F8/0.jpg',
    },
    {
      id: 'heart_health',
      title: 'Heart Health',
      step: 'Begin with the feet together and hands on the lower abdomen...',
      videoUrl: 'https://youtu.be/Q-s2yXsCh4g?si=4H8ptZCfj76qU-z3',
      thumbnailUrl: 'https://img.youtube.com/vi/Q-s2yXsCh4g/maxresdefault.jpg',
    },
    {
      id: 'osteoporosis',
      title: 'Osteoporosis',
      step: 'Use soup cans, wooden spoons, or light dumbbells...',
      videoUrl: 'https://www.youtube.com/live/zEpVUoM302M?si=xA4Tp4MLGR2t-Xhr',
      thumbnailUrl: 'https://img.youtube.com/vi/zEpVUoM302M/0.jpg',
    },
  ];

  const openVideo = (videoUrl) => {
    setCurrentVideoUrl(videoUrl);
    setModalVisible(true);
  };

  // Separate the selected exercise and other exercises
  const selectedExerciseData = exercises.find((item) => item.id === selectedExercise);
  const otherExercises = exercises.filter((item) => item.id !== selectedExercise);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color="#E55F2C" />
        </TouchableOpacity>
        <Text style={styles.header}>Suggested Exercise</Text>
      </View>

      {/* Sub Header with Dropdown */}
      <View style={styles.subHeaderContainer}>
        <Text style={styles.subHeader}>Tai Chi Quan Exercises</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={selectedExercise}
            onValueChange={(itemValue) => setSelectedExercise(itemValue)}
            style={styles.picker}
            dropdownIconColor="#FF5722"
          >
            {exercises.map((exercise) => (
              <Picker.Item
                key={exercise.id}
                label={exercise.title}
                value={exercise.id}
              />
            ))}
          </Picker>
        </View>
      </View>

      <ScrollView style={styles.scrollView}>
        <TouchableOpacity style={styles.exerciseCard} onPress={() => openVideo(selectedExerciseData.videoUrl)}>
          <Image source={{ uri: selectedExerciseData.thumbnailUrl }} style={styles.thumbnail} />
          <View style={styles.textContainer}>
            <Text style={styles.exerciseTitle}>{selectedExerciseData.title}</Text>
            <Text style={styles.exerciseStep}>{selectedExerciseData.step}</Text>
          </View>
        </TouchableOpacity>

        <Text style={styles.otherVideosHeader}>Other Exercises</Text>
        {otherExercises.map((exercise, index) => (
          <TouchableOpacity key={index} style={styles.exerciseCard} onPress={() => openVideo(exercise.videoUrl)}>
            <Image source={{ uri: exercise.thumbnailUrl }} style={styles.thumbnail} />
            <View style={styles.textContainer}>
              <Text style={styles.exerciseTitle}>{exercise.title}</Text>
              <Text style={styles.exerciseStep}>{exercise.step}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Modal animationType="slide" transparent={false} visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalContainer}>
          <TouchableOpacity style={styles.closeButton} onPress={() => setModalVisible(false)}>
            <Ionicons name="close" size={30} color="#FFF" />
          </TouchableOpacity>
          {currentVideoUrl ? (
            <WebView source={{ uri: currentVideoUrl }} style={{ flex: 1 }} allowsFullscreenVideo />
          ) : (
            <Text style={styles.errorText}>No video available</Text>
          )}
        </View>
      </Modal>
      <View style={styles.bottomNav}>
        <TouchableOpacity onPress={() => navigation.navigate('HomePage')}>
          <Ionicons name="home" size={24} color="#4f90ff" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Exercise')}>
          <Ionicons name="walk" size={24} color="#4f90ff" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Community')}>
          <Ionicons name="chatbox" size={24} color="#4f90ff" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
          <Ionicons name="person" size={24} color="#4f90ff" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  headerContainer: { flexDirection: 'row', alignItems: 'center', padding: 15, marginTop: 30 },
  header: { fontSize: 24, fontWeight: 'bold', color: '#FF5722', paddingLeft: 10 },
  subHeaderContainer: { padding: 15 },
  subHeader: { fontSize: 20, color: '#4f90ff', fontWeight: '600', marginBottom: 10 },
  pickerContainer: { borderColor: '#ddd', borderWidth: 1, borderRadius: 10 },
  picker: { color: '#FF5722' },
  scrollView: { paddingHorizontal: 10, paddingBottom: 50 },
  exerciseCard: { flexDirection: 'row', padding: 10, borderRadius: 8, marginBottom: 10, elevation: 3, backgroundColor: '#FFF' },
  thumbnail: { width: 100, height: 100, borderRadius: 8 },
  textContainer: { flex: 1, marginLeft: 10 },
  exerciseTitle: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  exerciseStep: { fontSize: 14, color: '#666' },
  otherVideosHeader: { fontSize: 18, fontWeight: 'bold', color: '#4f90ff', marginVertical: 10 },
  modalContainer: { flex: 1, backgroundColor: '#000' },
  closeButton: { position: 'absolute', top: 40, right: 20, zIndex: 1 },
  errorText: { color: '#FFF', textAlign: 'center', marginTop: 20 },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#DDD',
    paddingVertical: 10,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
});

export default Exercise;
