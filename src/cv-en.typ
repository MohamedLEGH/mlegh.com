// Web variant of the CV: same content as cv/cv.typ, without the PDF page footer.
#import "@preview/brilliant-cv:3.3.0": cv

#let metadata = toml("cv/metadata.toml") + (language: "en")
#let footer = metadata.layout.at("footer", default: (:))
#let metadata = metadata + (
  layout: metadata.layout + (
    footer: footer + (display_footer: false),
  ),
)

#let import-modules(modules, lang: metadata.language) = {
  for module in modules {
    include {
      "cv/modules_" + lang + "/" + module + ".typ"
    }
  }
}

#show: cv.with(
  metadata,
  profile-photo: image("cv/assets/photo.jpeg"),
)

#import-modules((
  "education",
  "professional",
  "teaching",
  "skills",
  "projects",
  "publications",
))
