# atv (video-control-frontend)

atv is a ad streaming app

## Install the dependencies

```bash
yarn
# or
npm install
# or
pnpm install
```

## Environment Configuration

Create a `.env` file in the root directory with the following:

```env
VITE_API_BASE_URL=http://localhost:8000/api
```

Update the `VITE_API_BASE_URL` to match your backend API URL.

### Start the app in development mode (hot-code reloading, error reporting, etc.)

```bash
quasar dev
```

### Lint the files

```bash
yarn lint
# or
npm run lint
```

### Format the files

```bash
yarn format
# or
npm run format
```

### Build the app for production

```bash
quasar build
```

### Customize the configuration

See [Configuring quasar.config.js](https://v2.quasar.dev/quasar-cli-vite/quasar-config-js).
