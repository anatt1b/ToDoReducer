import { StatusBar } from 'expo-status-bar';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useTodos, Todo } from './hooks/useTodos';

export default function App() {
  // Haetaan tila ja toiminnot omasta hookista
  const { todos, newTaskText, setNewTaskText, addTodo, toggleTodo, removeTodo } = useTodos();

  // Oma funktio, joka kertoo miltä yksi listan rivi näyttää.
  // FlatList kutsuu tätä jokaiselle tehtävälle.
  const renderTask = ({ item }: { item: Todo }) => (
    <Pressable
      onPress={() => toggleTodo(item.id)}     // lyhyt painallus: tehty / ei tehty
      onLongPress={() => removeTodo(item.id)} // pitkä painallus: poista
      // Jos tehtävä on tehty, lisätään taskDone-tyyli (harmaa tausta)
      style={[styles.task, item.done && styles.taskDone]}
    >
      {/* Tehdyn tehtävän teksti yliviivataan */}
      <Text style={[styles.taskText, item.done && styles.taskTextDone]}>
        {item.text}
      </Text>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      {/* Puhelimen yläpalkin tekstit (kello, akku) valkoisiksi */}
      <StatusBar style="light" />

      {/* Violetti otsikkopalkki */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Simple Todo</Text>
      </View>

      {/* Tekstikenttä ja Add-nappi vierekkäin */}
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Add a new task"
          value={newTaskText}           // kentän sisältö tulee tilasta
          onChangeText={setNewTaskText} // kirjoitettaessa tila päivittyy
        />
        <Pressable style={styles.addButton} onPress={addTodo}>
          <Text style={styles.addButtonText}>Add</Text>
        </Pressable>
      </View>

      {/* Tehtävälista */}
      <FlatList
        data={todos}                   // mitä listataan
        keyExtractor={item => item.id} // jokaisen rivin uniikki tunniste
        renderItem={renderTask}        // miltä rivi näyttää
      />
    </View>
  );
}

const styles = StyleSheet.create({
  // Koko näkymä täyttää ruudun, vaaleanharmaa tausta
  container: { flex: 1, backgroundColor: '#f2f2f2' },

  // Otsikkopalkki. paddingTop jättää tilaa puhelimen yläpalkille.
  header: {
    backgroundColor: '#5b3fe0',
    paddingTop: 50,
    paddingBottom: 16,
    alignItems: 'center',
  },
  headerText: { color: 'white', fontSize: 20, fontWeight: '600' },

  // flexDirection: 'row' asettaa kentän ja napin vierekkäin
  inputRow: { flexDirection: 'row', padding: 10, gap: 10 },

  // flex: 1 venyttää kentän täyttämään vapaan tilan
  input: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 6,
    paddingHorizontal: 12,
    height: 44,
    fontSize: 16,
  },

  // Vihreä Add-nappi
  addButton: {
    backgroundColor: '#1db87a',
    borderRadius: 6,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  addButtonText: { color: 'white', fontWeight: 'bold', fontSize: 16 },

  // Yksi tehtävärivi: valkoinen laatikko pyöristetyillä kulmilla
  task: {
    backgroundColor: 'white',
    marginHorizontal: 10,
    marginBottom: 10,
    padding: 16,
    borderRadius: 6,
  },
  taskDone: { backgroundColor: '#e8edf5' }, // tehdyn tehtävän tausta
  taskText: { fontSize: 16 },
  taskTextDone: { textDecorationLine: 'line-through', color: '#888' }, // yliviivaus
});