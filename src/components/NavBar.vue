<template>
  <div>
    <b-navbar toggleable="lg" type="dark" variant="dark">
      <b-navbar-brand class="arrow-button" href="#">
        <b-icon icon="arrow-right" v-b-toggle.sidebar-no-header></b-icon>
      </b-navbar-brand>
      <b-navbar-toggle target="nav-collapse"></b-navbar-toggle>
      <b-collapse id="nav-collapse" is-nav>
        <!-- <b-navbar-nav>
          <b-nav-item>
            <b-icon icon="arrow-right" v-b-toggle.sidebar-no-header></b-icon>
          </b-nav-item> -->
        <!-- <b-nav-item>
            <router-link to="/">Home</router-link>
          </b-nav-item>
          <b-nav-item>
            <router-link to="/post">Posts</router-link>
          </b-nav-item>
          <b-nav-item>
            <router-link to="/about">About</router-link>
          </b-nav-item>
        </b-navbar-nav> -->
      </b-collapse>
    </b-navbar>
  </div>
</template>

<style>
.arrow-button {
  margin-left: 20px;
}
</style>
