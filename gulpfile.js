const { src, dest, series, parallel, watch } = require('gulp');
const autoprefixer = require('gulp-autoprefixer');
const cssbeautify = require('gulp-cssbeautify');
const groupMediaQueries = require('gulp-group-css-media-queries');
const plumber = require('gulp-plumber');
const browserSync = require('browser-sync').create();
const notify = require('gulp-notify');
const del = require('del');
const newer = require('gulp-newer');
const webp = require('gulp-webp');

const srcPath = 'src/';
const distPath = 'dist/';

const path = {
  build: {
    html: distPath,
    css: distPath + 'assets/css/',
    js: distPath + 'assets/js/',
    images: distPath + 'assets/img/',
    fonts: distPath + 'assets/fonts/',
    video: distPath + 'assets/video/'
  },
  src: {
    html: srcPath + '*.html',
    css: srcPath + 'assets/css/**/*.css',
    js: srcPath + 'assets/js/**/*.js',
    images: srcPath + 'assets/img/**/*.{webp,png,svg,jpg,jpeg,gif}',
    fonts: srcPath + 'assets/fonts/**/*.{eot,woff,woff2,ttf,svg}',
    video: srcPath + 'assets/video/**/*.mp4'
  },
  clean: './' + distPath
};

// HTML
function html() {
  return src(path.src.html)
    .pipe(dest(path.build.html))
    .pipe(browserSync.stream());
}

// CSS
function css() {
  return src(path.src.css)
    .pipe(plumber({
      errorHandler: notify.onError({
        title: "CSS Error",
        message: "Error: <%= error.message %>"
      })
    }))
    .pipe(groupMediaQueries())
    .pipe(autoprefixer({ overrideBrowserslist: ["last 5 versions"] }))
    .pipe(cssbeautify())
    .pipe(dest(path.build.css))
    .pipe(browserSync.stream());
}

// JS
function js() {
  return src(path.src.js)
    .pipe(plumber({
      errorHandler: notify.onError({
        title: "JS Error",
        message: "Error: <%= error.message %>"
      })
    }))
    .pipe(dest(path.build.js))
    .pipe(browserSync.stream());
}

// IMAGES
function convertToWebpTask() {
  return src('src/assets/img/**/*.{jpg,jpeg}', { since: 0 })
    .pipe(webp())
    .pipe(dest(function (file) {
      return file.base;
    }));
}

function cleanJpgJpegTask() {
  return del(['src/assets/img/**/*.{jpg,jpeg}']);
}

function copyImagesTask() {
  return src('src/assets/img/**/*.{webp,png,svg,ico}', { since: 0 })
    .pipe(newer(path.build.images))
    .pipe(dest(path.build.images))
    .pipe(browserSync.stream());
}

const images = series(convertToWebpTask, cleanJpgJpegTask, copyImagesTask);

// FONTS
function fonts() {
  return src(path.src.fonts)
    .pipe(dest(path.build.fonts))
    .pipe(browserSync.stream());
}

// VIDEO
function video() {
  return src(path.src.video)
    .pipe(dest(path.build.video))
    .pipe(browserSync.stream());
}

// CLEAN
function clean() {
  return del(path.clean);
}

// SERVER
function serve() {
  browserSync.init({
    server: {
      baseDir: "./dist/",
      directory: true,
    },
    notify: false
  });
}

// WATCH
function watchFiles() {
  watch([path.src.html], html);
  watch([path.src.css], css);
  watch([path.src.js], js);
  watch(['src/assets/img/**/*.{jpg,jpeg,webp,png,svg,ico}'], images);
  watch([path.src.fonts], fonts);
  watch([path.src.video], video);
}

// BUILD
const build = series(
  clean,
  parallel(html, css, js, images, fonts, video)
);

// DEV (сначала билд, затем слежение и сервер)
const dev = series(
  build,
  parallel(watchFiles, serve)
);

// EXPORTS
exports.html = html;
exports.css = css;
exports.js = js;
exports.images = images;
exports.fonts = fonts;
exports.video = video;
exports.clean = clean;
exports.build = build;
exports.watch = dev;
exports.default = dev;
