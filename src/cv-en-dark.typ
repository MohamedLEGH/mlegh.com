// Web variant of the CV: same content as cv/cv.typ, without the PDF page footer.
#import "@preview/brilliant-cv:3.3.0": cv

#let metadata = toml("cv/metadata.toml") + (language: "en")
#let metadata = metadata + (layout: metadata.layout + (awesome_color: "#f472b6"))
#let footer = metadata.layout.at("footer", default: (:))
#let metadata = metadata + (
  layout: metadata.layout + (
    footer: footer + (display_footer: false),
  ),
)

#let import-modules(modules, lang: metadata.language) = {
  for module in modules {
    include {
      "cv-dark/modules_" + lang + "/" + module + ".typ"
    }
  }
}

#set page(fill: rgb("#121212"))
#show text.where(fill: black): set text(fill: rgb("#eaeaea"))
#show text.where(fill: rgb("#343a40")): set text(fill: rgb("#eaeaea"))
#show text.where(fill: rgb("#212529")): set text(fill: rgb("#eaeaea"))
#show text.where(fill: rgb("#999999")): set text(fill: rgb("#9ca3af"))
#show line: set line(stroke: 0.9pt + rgb("#3f3f46"))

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
