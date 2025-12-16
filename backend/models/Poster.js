const PosterSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["template", "image"],
      required: true
    },

    image: String,
    template: String,

    title: String,
    subtitle: String,
    description: String,
    date: String,
    ctaText: String,
    ctaLink: String,

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  },
  { timestamps: true }
);
