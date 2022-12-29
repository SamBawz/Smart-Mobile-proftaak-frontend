<!-- <script>
export default {
  data() {
    return {
      variant: "dark",
    };
  },
};
</script> -->

<template>
  <div>
    <b-sidebar
      id="sidebar-no-header"
      aria-labelledby="sidebar-no-header-title"
      no-header
      bg-variant="dark"
      text-variant="light"
      backdrop-variant="dark"
      backdrop
      shadow
    >
      <template #default="{ hide }">
        <div class="p-3">
          <h4 id="sidebar-no-header-title">
            <b-icon icon="arrow-left" block @click="hide"></b-icon>
          </h4>
          <nav class="mb-3">
            <b-nav vertical>
              <b-nav-item @click="hide">
                <router-link to="/">
                  <b-icon
                    icon="house"
                    style="width: 24px; height: 24px"
                  ></b-icon>
                  Home
                </router-link>
              </b-nav-item>
              <b-nav-item @click="hide">
                <router-link to="/post">
                  <b-icon icon="newspaper" style="width: 24px; height: 24px">
                  </b-icon>
                  Posts
                </router-link>
              </b-nav-item>
              <b-nav-item @click="hide">
                <router-link to="/about">
                  <b-icon icon="person" style="width: 24px; height: 24px">
                  </b-icon>
                  About
                </router-link>
              </b-nav-item>
            </b-nav>
          </nav>
        </div>
      </template>
    </b-sidebar>
  </div>
</template>

<style>
.nobull {
  list-style-type: none;
}
</style>
