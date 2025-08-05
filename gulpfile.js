const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const uglify = require('gulp-uglify');
const imagemin = require('gulp-imagemin');

// Compilar SASS
function compilarSass() {
  return gulp.src('src/sass/*.scss')
    .pipe(sass({ outputStyle: 'compressed' }))
    .pipe(gulp.dest('dist/css'));
}

// Comprimir JS
function comprimirJS() {
  return gulp.src('src/js/*.js')
    .pipe(uglify())
    .pipe(gulp.dest('dist/js'));
}

// Comprimir Imagens
function comprimirImagens() {
  return gulp.src('src/images/*')
    .pipe(imagemin())
    .pipe(gulp.dest('dist/images'));
}

// Tarefa padrão
exports.default = gulp.series(
  compilarSass,
  comprimirJS,
  comprimirImagens
);
