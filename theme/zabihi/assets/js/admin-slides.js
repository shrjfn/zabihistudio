/* Image picker for the "Second image" field on Homepage slides. */
jQuery(function ($) {
  var frame;
  var $box = $('.zabihi-image-field');
  $box.on('click', '.zabihi-image-choose', function (e) {
    e.preventDefault();
    if (!frame) {
      frame = wp.media({ library: { type: 'image' }, multiple: false });
      frame.on('select', function () {
        var a = frame.state().get('selection').first().toJSON();
        var url = (a.sizes && a.sizes.medium ? a.sizes.medium.url : a.url);
        $box.find('input[name="zabihi_image2"]').val(a.id);
        $box.find('.zabihi-image-preview').html($('<img>', { src: url, alt: '', css: { maxWidth: '200px', height: 'auto' } }));
        $box.find('.zabihi-image-remove').prop('hidden', false);
      });
    }
    frame.open();
  });
  $box.on('click', '.zabihi-image-remove', function (e) {
    e.preventDefault();
    $box.find('input[name="zabihi_image2"]').val('');
    $box.find('.zabihi-image-preview').empty();
    $(this).prop('hidden', true);
  });
});
