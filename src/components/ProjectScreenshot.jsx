function hideFailedImage(event) {
  event.currentTarget.hidden = true;
}

function hidePreviouslyFailedImage(image) {
  if (image?.complete && !image.naturalWidth) image.hidden = true;
}

export default function ProjectScreenshot({ project, slide, ...props }) {
  const directory = project.screenshotDir ?? `/screenshots/${project.slug}`;

  return (
    <img
      {...props}
      src={`${directory}/slide-${slide}.webp`}
      ref={hidePreviouslyFailedImage}
      onError={hideFailedImage}
    />
  );
}
