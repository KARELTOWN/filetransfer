<template>
  <div class="container-fluid container-auth-layout">
    <div class="row h-100">
      <div class="col-lg-6 col-12 left-panel d-flex flex-column justify-content-center">
        <h1 class="text-center">
          <slot name="pageTitle"></slot>
        </h1>
        <slot name="form"></slot>
      </div>
      <div class="col-lg-6 col-12 auth-image">
      </div>
    </div>
  </div>
</template>
<style scoped>
.auth-image {
  background-image: url('/images/filetransfer_auth_page.jpg');
  background-repeat: no-repeat;
  background-size: cover;
}
.container-auth-layout {
height: 100vh;
}
</style>
