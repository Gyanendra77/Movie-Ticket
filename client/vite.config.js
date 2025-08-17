import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import { fileURLToPath } from 'url'
import path from 'path'

// https://vitejs.dev/config/
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const repoRoot = path.resolve(__dirname, '..')
const imagesDir = path.resolve(repoRoot, 'images')

export default defineConfig({
	plugins: [react()],
	server: {
		fs: {
			// Explicitly allow the repo root and the images directory so imports like
			// `import img from '../../../images/foo.png'` work in dev
			allow: [repoRoot, imagesDir]
		}
	}
})
