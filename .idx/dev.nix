{pkgs}: {
  channel = "stable-24.05";
  packages = [
    pkgs.nodejs_20
    (pkgs.python3.withPackages (ps: [
      ps.django
      ps.djangorestframework
      ps.django-cors-headers
    ]))
  ];
  idx.extensions = [
    "svelte.svelte-vscode"
    "vue.volar"
    "ms-python.python"
  ];
  idx.previews = {
    previews = {
      web = {
        command = [
          "npm"
          "run"
          "dev"
          "--"
          "--port"
          "$PORT"
          "--host"
          "0.0.0.0"
        ];
        manager = "web";
      };
    };
  };
}