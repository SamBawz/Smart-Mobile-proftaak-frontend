<template>
  <div class="post-card">
    <b-card-group>
      <b-card title="Title">
        <b-card-text> Description of the post </b-card-text>
        <template #footer>
          <small class="text-muted">Last updated 3 mins ago</small>
        </template>
      </b-card>
    </b-card-group>
  </div>
</template>

<style>
.post-card {
  margin: 20px;
}
</style>
