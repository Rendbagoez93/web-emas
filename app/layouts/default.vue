<template>
  <div class="flex min-h-dvh flex-col">
    <LayoutSkipLink />
    <LayoutHeader />
    <main id="konten" class="flex-1">
      <slot />
    </main>
    <LayoutFooter />
    <LayoutFloatingWhatsApp />
  </div>
</template>
