<template>
  <q-page class="q-pa-md">
    <div class="row q-mb-md">
      <div class="col">
        <div class="text-h5">My Videos</div>
      </div>
      <div class="col-auto">
        <q-btn
          color="primary"
          label="Upload Video"
          icon="upload"
          @click="showUploadDialog = true"
        />
      </div>
    </div>

    <!-- Upload Dialog -->
    <q-dialog v-model="showUploadDialog" persistent>
      <q-card style="min-width: 500px">
        <q-card-section>
          <div class="text-h6">Upload Video</div>
        </q-card-section>

        <q-card-section>
          <q-form @submit="onUpload" class="q-gutter-md">
            <q-file
              v-model="uploadForm.video"
              label="Video File"
              accept="video/mp4,video/webm"
              :max-file-size="104857600"
              :rules="[val => !!val || 'Video file is required']"
              outlined
              clearable
            >
              <template v-slot:prepend>
                <q-icon name="video_file" />
              </template>
            </q-file>

            <q-input
              v-model="uploadForm.title"
              label="Title"
              :rules="[val => !!val || 'Title is required', val => val.length <= 255 || 'Title must be less than 255 characters']"
              outlined
              dense
            />

            <q-input
              v-model="uploadForm.description"
              label="Description"
              type="textarea"
              :rules="[val => !val || val.length <= 1000 || 'Description must be less than 1000 characters']"
              outlined
              rows="3"
            />

            <div v-if="uploadError" class="text-negative q-mt-sm">
              {{ uploadError }}
            </div>

            <q-card-actions align="right">
              <q-btn flat label="Cancel" color="negative" v-close-popup />
              <q-btn
                type="submit"
                label="Upload"
                color="primary"
                :loading="uploading"
              />
            </q-card-actions>
          </q-form>
        </q-card-section>
      </q-card>
    </q-dialog>

    <!-- Videos List -->
    <div v-if="loading && videos.length === 0" class="row justify-center q-pa-lg">
      <q-spinner color="primary" size="3em" />
    </div>

    <div v-else-if="videos.length === 0" class="text-center q-pa-lg">
      <q-icon name="video_library" size="4em" color="grey" />
      <div class="text-h6 q-mt-md text-grey">No videos yet</div>
      <div class="text-body2 text-grey q-mt-sm">Upload your first video to get started</div>
    </div>

    <div v-else class="row q-gutter-md">
      <q-card
        v-for="video in videos"
        :key="video.id"
        class="col-12 col-sm-6 col-md-4"
        style="max-width: 400px"
      >
        <q-card-section>
          <div class="text-h6 q-mb-sm">{{ video.title }}</div>
          <div v-if="video.description" class="text-body2 text-grey q-mb-sm">
            {{ video.description }}
          </div>
          <div class="text-caption text-grey">
            <q-icon name="schedule" size="xs" />
            {{ new Date(video.created_at).toLocaleDateString() }}
          </div>
          <div v-if="video.file_size_human" class="text-caption text-grey q-mt-xs">
            <q-icon name="storage" size="xs" />
            {{ video.file_size_human }}
          </div>
        </q-card-section>

        <q-card-section v-if="video.thumbnail_url" class="q-pt-none">
          <q-img :src="video.thumbnail_url" :alt="video.title" />
        </q-card-section>

        <q-card-actions>
          <q-btn
            flat
            label="View"
            icon="play_arrow"
            color="primary"
            @click="viewVideo(video)"
          />
          <q-btn
            flat
            label="Download"
            icon="download"
            color="secondary"
            @click="downloadVideo(video)"
          />
        </q-card-actions>
      </q-card>
    </div>

    <!-- Pagination -->
    <div v-if="pagination && pagination.meta.last_page > 1" class="row justify-center q-mt-md">
      <q-pagination
        v-model="currentPage"
        :max="pagination.meta.last_page"
        :max-pages="7"
        direction-links
        boundary-links
        @update:model-value="loadVideos"
      />
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useQuasar } from 'quasar';
import { listVideos, createVideo, type Video, type PaginatedVideosResponse, type CreateVideoData } from '../api/video';

const $q = useQuasar();

const videos = ref<Video[]>([]);
const loading = ref(false);
const pagination = ref<PaginatedVideosResponse | null>(null);
const currentPage = ref(1);

const showUploadDialog = ref(false);
const uploading = ref(false);
const uploadError = ref<string | null>(null);
const uploadForm = ref<{
  video: File | null;
  title: string;
  description: string;
}>({
  video: null,
  title: '',
  description: '',
});

onMounted(async () => {
  await loadVideos();
});

async function loadVideos() {
  loading.value = true;
  try {
    const response = await listVideos(currentPage.value);
    videos.value = response.data;
    pagination.value = response;
  } catch (error) {
    console.error(error);
    $q.notify({
      type: 'negative',
      message: 'Failed to load videos',
      position: 'top',
    });
  } finally {
    loading.value = false;
  }
}

async function onUpload() {
  const videoFile = uploadForm.value.video;
  if (!videoFile) {
    uploadError.value = 'Please select a video file';
    return;
  }

  uploading.value = true;
  uploadError.value = null;

  try {
    const data = {
      video: videoFile,
      title: uploadForm.value.title,
      ...(uploadForm.value.description ? { description: uploadForm.value.description } : {}),
    } as CreateVideoData;

    await createVideo(data);
    $q.notify({
      type: 'positive',
      message: 'Video uploaded successfully!',
      position: 'top',
    });

    // Reset form and close dialog
    uploadForm.value = {
      video: null,
      title: '',
      description: '',
    };
    showUploadDialog.value = false;

    // Reload videos list
    await loadVideos();
  } catch (err: unknown) {
    const error = err as { response?: { data?: { message?: string } } };
    uploadError.value = error.response?.data?.message || 'Failed to upload video';
  } finally {
    uploading.value = false;
  }
}

function viewVideo(video: Video) {
  if (video.stream_url) {
    window.open(video.stream_url, '_blank');
  } else if (video.file_url) {
    window.open(video.file_url, '_blank');
  }
}

function downloadVideo(video: Video) {
  if (video.download_url) {
    window.open(video.download_url, '_blank');
  }
}
</script>
