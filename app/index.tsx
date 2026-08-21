import React, { useState } from 'react';
import {
    View,
    Text,
    Image,
    StyleSheet,
    ScrollView,
    StatusBar,
    TouchableOpacity,
    Dimensions,
    SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

// Design dimensions: 412 x 917
const DESIGN_WIDTH = 412;
const DESIGN_HEIGHT = 917;
const scale = Math.min(width / DESIGN_WIDTH, height / DESIGN_HEIGHT);

export default function App() {
    const [showMore, setShowMore] = useState(false);
    const [isLiked, setIsLiked] = useState(false);

    const toggleShowMore = () => setShowMore(!showMore);
    const toggleLike = () => setIsLiked(!isLiked);

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="light-content" backgroundColor="#000000" />
            <ScrollView
                style={styles.container}
                contentContainerStyle={styles.contentContainer}
                showsVerticalScrollIndicator={false}
            >
                {/* Header */}
                <View style={styles.header}>
                    <View style={styles.headerLeft}>
                        <Text style={styles.netflixLogo}>NETFLIX</Text>
                        <View style={styles.headerDivider} />
                        <Text style={styles.headerTitle}>My Demon</Text>
                    </View>
                    <TouchableOpacity style={styles.headerIcon}>
                        <Ionicons name="notifications-outline" size={22} color="#FFFFFF" />
                    </TouchableOpacity>
                </View>

                {/* Main Poster Card */}
                <View style={styles.posterCard}>
                    <LinearGradient
                        colors={['#1a0a0a', '#0d0d0d']}
                        style={styles.posterGradient}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                    >
                        {/* Poster Image Placeholder */}
                        <View style={styles.posterImageContainer}>
                            <Image
                                source={{ uri: 'https://picsum.photos/seed/demon/400/500' }}
                                style={styles.posterImage}
                                resizeMode="cover"
                            />
                            <LinearGradient
                                colors={['transparent', 'rgba(0,0,0,0.7)']}
                                style={styles.posterOverlay}
                                start={{ x: 0, y: 0.5 }}
                                end={{ x: 0, y: 1 }}
                            />
                        </View>

                        {/* Poster Content Overlay */}
                        <View style={styles.posterContent}>
                            <Text style={styles.posterTitle}>My Demon</Text>
                            <View style={styles.posterMeta}>
                                <Text style={styles.metaText}>2023</Text>
                                <View style={styles.metaDot} />
                                <Text style={styles.metaText}>KDrama</Text>
                                <View style={styles.metaDot} />
                                <Text style={styles.metaText}>21 Eps.</Text>
                            </View>
                            <View style={styles.ratingContainer}>
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <Ionicons
                                        key={star}
                                        name="star"
                                        size={16}
                                        color="#FFD700"
                                        style={styles.starIcon}
                                    />
                                ))}
                                <Text style={styles.ratingText}>4.8</Text>
                            </View>
                        </View>
                    </LinearGradient>
                </View>

                {/* Title & Action Row */}
                <View style={styles.titleRow}>
                    <Text style={styles.showTitle}>MY DEMON</Text>
                    <TouchableOpacity style={styles.showMoreBtn} onPress={toggleShowMore}>
                        <Text style={styles.showMoreText}>show More</Text>
                        <Ionicons
                            name={showMore ? 'chevron-up' : 'chevron-down'}
                            size={16}
                            color="#AAAAAA"
                        />
                    </TouchableOpacity>
                </View>

                {/* Expandable Description */}
                {showMore && (
                    <View style={styles.expandableContent}>
                        <Text style={styles.descriptionText}>
                            A thrilling K-drama about a demon who loses his powers and
                            must navigate the human world. With stunning visuals and
                            captivating performances, this series keeps you on the edge
                            of your seat.
                        </Text>
                        <View style={styles.genreTags}>
                            {['Fantasy', 'Romance', 'Thriller', 'Comedy'].map((genre) => (
                                <View key={genre} style={styles.genreTag}>
                                    <Text style={styles.genreTagText}>{genre}</Text>
                                </View>
                            ))}
                        </View>
                    </View>
                )}

                {/* Comments Section */}
                <View style={styles.commentsSection}>
                    <View style={styles.commentsHeader}>
                        <Text style={styles.commentsTitle}>Comments</Text>
                        <Text style={styles.commentsCount}>128</Text>
                    </View>

                    {/* Comment Item */}
                    <View style={styles.commentItem}>
                        <View style={styles.commentAvatar}>
                            <Text style={styles.avatarText}>JD</Text>
                        </View>
                        <View style={styles.commentContent}>
                            <View style={styles.commentUserRow}>
                                <Text style={styles.commentUser}>Jane Doe</Text>
                                <Text style={styles.commentTime}>2h ago</Text>
                            </View>
                            <Text style={styles.commentText}>
                                Absolutely loved this drama! The chemistry between the
                                leads is incredible.
                            </Text>
                            <View style={styles.commentActions}>
                                <TouchableOpacity style={styles.commentAction}>
                                    <Ionicons name="heart-outline" size={14} color="#888" />
                                    <Text style={styles.commentActionText}>24</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.commentAction}>
                                    <Ionicons name="chatbubble-outline" size={14} color="#888" />
                                    <Text style={styles.commentActionText}>Reply</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>

                    {/* Comment Item 2 */}
                    <View style={styles.commentItem}>
                        <View style={[styles.commentAvatar, styles.commentAvatar2]}>
                            <Text style={styles.avatarText}>MK</Text>
                        </View>
                        <View style={styles.commentContent}>
                            <View style={styles.commentUserRow}>
                                <Text style={styles.commentUser}>Mike K.</Text>
                                <Text style={styles.commentTime}>5h ago</Text>
                            </View>
                            <Text style={styles.commentText}>
                                The plot twists are mind-blowing! Can't wait for season 2.
                            </Text>
                            <View style={styles.commentActions}>
                                <TouchableOpacity style={styles.commentAction}>
                                    <Ionicons name="heart" size={14} color="#E50914" />
                                    <Text style={[styles.commentActionText, styles.likedText]}>12</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.commentAction}>
                                    <Ionicons name="chatbubble-outline" size={14} color="#888" />
                                    <Text style={styles.commentActionText}>Reply</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Download Button */}
                <TouchableOpacity style={styles.downloadBtn}>
                    <LinearGradient
                        colors={['#E50914', '#B20710']}
                        style={styles.downloadGradient}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                    >
                        <Ionicons name="download-outline" size={20} color="#FFFFFF" />
                        <Text style={styles.downloadText}>Download</Text>
                    </LinearGradient>
                </TouchableOpacity>

                {/* Bottom spacing */}
                <View style={styles.bottomSpacing} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#000000',
    },
    container: {
        flex: 1,
        backgroundColor: '#000000',
    },
    contentContainer: {
        paddingHorizontal: 16,
        paddingTop: 8,
        paddingBottom: 30,
        alignItems: 'center',
    },

    // Header
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        paddingVertical: 12,
        paddingHorizontal: 4,
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    netflixLogo: {
        color: '#E50914',
        fontSize: 18,
        fontWeight: '700',
        letterSpacing: 2,
    },
    headerDivider: {
        width: 1,
        height: 20,
        backgroundColor: '#333',
        marginHorizontal: 12,
    },
    headerTitle: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '500',
    },
    headerIcon: {
        padding: 4,
    },

    // Poster Card
    posterCard: {
        width: '100%',
        aspectRatio: 412 / 500,
        borderRadius: 35,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.08)',
        overflow: 'hidden',
        marginTop: 4,
        marginBottom: 16,
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 20 },
        shadowOpacity: 0.6,
        shadowRadius: 40,
        elevation: 30,
    },
    posterGradient: {
        flex: 1,
        borderRadius: 35,
        overflow: 'hidden',
    },
    posterImageContainer: {
        flex: 1,
        position: 'relative',
        backgroundColor: '#1a0a0a',
    },
    posterImage: {
        width: '100%',
        height: '100%',
    },
    posterOverlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '60%',
    },
    posterContent: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 20,
        paddingBottom: 24,
    },
    posterTitle: {
        color: '#FFFFFF',
        fontSize: 28,
        fontWeight: '700',
        marginBottom: 6,
        letterSpacing: 0.5,
    },
    posterMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    metaText: {
        color: '#CCCCCC',
        fontSize: 13,
        fontWeight: '400',
    },
    metaDot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: '#666',
        marginHorizontal: 8,
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    starIcon: {
        marginRight: 2,
    },
    ratingText: {
        color: '#FFD700',
        fontSize: 13,
        fontWeight: '600',
        marginLeft: 6,
    },

    // Title Row
    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        paddingVertical: 8,
        paddingHorizontal: 4,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.05)',
    },
    showTitle: {
        color: '#FFFFFF',
        fontSize: 20,
        fontWeight: '700',
        letterSpacing: 2,
    },
    showMoreBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    showMoreText: {
        color: '#AAAAAA',
        fontSize: 13,
        fontWeight: '400',
        marginRight: 2,
    },

    // Expandable Content
    expandableContent: {
        width: '100%',
        paddingVertical: 16,
        paddingHorizontal: 4,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.05)',
    },
    descriptionText: {
        color: '#CCCCCC',
        fontSize: 14,
        lineHeight: 22,
        marginBottom: 14,
    },
    genreTags: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    genreTag: {
        backgroundColor: 'rgba(255,255,255,0.08)',
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.06)',
    },
    genreTagText: {
        color: '#AAAAAA',
        fontSize: 12,
        fontWeight: '400',
    },

    // Comments Section
    commentsSection: {
        width: '100%',
        paddingVertical: 16,
        paddingHorizontal: 4,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.05)',
    },
    commentsHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    commentsTitle: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: '600',
    },
    commentsCount: {
        color: '#888888',
        fontSize: 14,
        fontWeight: '400',
        backgroundColor: 'rgba(255,255,255,0.06)',
        paddingHorizontal: 10,
        paddingVertical: 2,
        borderRadius: 12,
    },

    // Comment Item
    commentItem: {
        flexDirection: 'row',
        marginBottom: 16,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.04)',
    },
    commentAvatar: {
        width: 38,
        height: 38,
        borderRadius: 19,
        backgroundColor: '#E50914',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
        flexShrink: 0,
    },
    commentAvatar2: {
        backgroundColor: '#2d7a8a',
    },
    avatarText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
    },
    commentContent: {
        flex: 1,
    },
    commentUserRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 4,
    },
    commentUser: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '500',
    },
    commentTime: {
        color: '#888888',
        fontSize: 11,
    },
    commentText: {
        color: '#CCCCCC',
        fontSize: 13,
        lineHeight: 20,
        marginBottom: 8,
    },
    commentActions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    commentAction: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    commentActionText: {
        color: '#888888',
        fontSize: 12,
    },
    likedText: {
        color: '#E50914',
    },

    // Download Button
    downloadBtn: {
        width: '100%',
        height: 52,
        borderRadius: 26,
        overflow: 'hidden',
        marginTop: 20,
        shadowColor: '#E50914',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 10,
    },
    downloadGradient: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
    },
    downloadText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
        letterSpacing: 1,
    },

    bottomSpacing: {
        height: 20,
    },
});


