const gulp = require('gulp');
const fileinclude = require('gulp-file-include');
const cleanCSS = require('gulp-clean-css');
const concat = require('gulp-concat');
const browserSync = require('browser-sync').create();

// HTML Compilation
function html() {
    return gulp.src(['src/*.html'])
        .pipe(fileinclude({
            prefix: '@@',
            basepath: '@file'
        }))
        .pipe(gulp.dest('./'))
        .pipe(browserSync.stream());
}

// CSS Pipeline
function css() {
    return gulp.src('src/css/*.css')
        .pipe(concat('app.css'))
        .pipe(cleanCSS({ compatibility: 'ie8' }))
        .pipe(gulp.dest('./css/'))
        .pipe(browserSync.stream());
}

// Assets Pipeline
function assets() {
    return gulp.src('src/assets/**/*')
        .pipe(gulp.dest('./assets/'))
        .pipe(browserSync.stream());
}

// Watch & Serve
function serve(done) {
    browserSync.init({
        server: {
            baseDir: "./"
        }
    });

    gulp.watch('src/**/*.html', html);
    gulp.watch('src/css/**/*.css', css);
    gulp.watch('src/assets/**/*', assets);
    done();
}

const build = gulp.series(gulp.parallel(html, css, assets));

exports.html = html;
exports.css = css;
exports.assets = assets;
exports.build = build;
exports.serve = gulp.series(build, serve);
exports.default = exports.serve;