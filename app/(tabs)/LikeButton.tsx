import React from 'react'
import { TouchableOpacity, Text, StyleSheet } from 'react-native'
import { ThumbsUp } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LikeButton() {
    const [liked, setLiked] = React.useState(false);

    return (
        <SafeAreaView style={styles.container}>
            <TouchableOpacity 
                style={[styles.button, liked && styles.likedButton]}
                onPress={() => setLiked(!liked)}
            >
                <ThumbsUp size={20} color={liked ? "#28a745" : "#6c757d"} />
                <Text style={[styles.text, liked && styles.likedText]}>
                    {liked ? 'Liked' : 'Like'}
                </Text>
            </TouchableOpacity>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
    },
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#ffffff',
        padding: 15,
        borderRadius: 25,
        borderWidth: 1,
        borderColor: '#ddd',
    },
    likedButton: {
        backgroundColor: '#e8f5e8',
        borderColor: '#28a745',
    },
    text: {
        marginLeft: 8,
        fontSize: 16,
        color: '#666',
    },
    likedText: {
        color: '#28a745',
    },
})
