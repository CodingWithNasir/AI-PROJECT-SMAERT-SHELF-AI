"""Build and compile the transfer learning classifier."""

import tensorflow as tf

from src.config import IMG_SIZE


def build_mobilenetv2_classifier(backbone_path=None):
    """Create a three-class model with ImageNet weights or a saved MobileNetV2 backbone."""
    base = tf.keras.applications.MobileNetV2(
        input_shape=(*IMG_SIZE, 3), include_top=False,
        weights="imagenet" if backbone_path is None else None)
    if backbone_path is not None:
        source = tf.keras.models.load_model(backbone_path, compile=False)
        backbone = next((layer for layer in source.layers
                         if isinstance(layer, tf.keras.Model) and layer.name.startswith("mobilenetv2")), None)
        if backbone is None:
            raise ValueError("Source model does not contain a MobileNetV2 backbone.")
        base.set_weights(backbone.get_weights())
    base.trainable = False
    inputs = tf.keras.Input(shape=(*IMG_SIZE, 3))
    x = base(inputs, training=False)
    x = tf.keras.layers.GlobalAveragePooling2D()(x)
    x = tf.keras.layers.Dropout(0.25)(x)
    outputs = tf.keras.layers.Dense(3, activation="softmax")(x)
    return tf.keras.Model(inputs, outputs, name="smart_shelf_mobilenetv2")


def compile_model(model, learning_rate=0.001):
    """Compile with integer labels and Adam optimization."""
    model.compile(optimizer=tf.keras.optimizers.Adam(learning_rate),
                  loss="sparse_categorical_crossentropy", metrics=["accuracy"])
    return model
