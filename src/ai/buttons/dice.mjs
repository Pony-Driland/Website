import TinyHtml from 'tiny-essentials/libs/html/TinyHtml';
import TinySimpleDice from 'tiny-essentials/libs/math/TinySimpleDice';
import { isJsonObject } from 'tiny-essentials/basics/objChecker';
import { alert } from 'tiny-essentials/webTemplates/bootstrap/5.3/html/BootstrapDialogs';

import TinyDices from 'tiny-dices';
import { saveAs } from 'file-saver';

import { console } from '../../dev.mjs';
import { getClient, tinyIo } from '../software/base.mjs';
import { isOnline } from '../software/enablerContent.mjs';
import { tinyLs } from '../../important.mjs';
import tinyLib from '../../files/tinyLib.mjs';
import { Tooltip } from '../../modules/TinyBootstrap.mjs';
import {
  DICE_ROLL_LIMIT,
  DICE_STEP_PAGE_SIZE,
  DICE_TOKEN_LIMIT,
  createDiceViewer,
  createPageGroup,
  createPager,
  diceCountLabel,
} from './diceSafety.mjs';

/**
 * Builds one row of the expression table.
 *
 * @param {import('tiny-essentials/libs/math/TinySimpleDice').ApplyDiceModifiersStep} step - Step to render.
 * @returns {TinyHtml<HTMLElement>} Table row.
 */
const createDiceResultRow = (step) => {
  const tr = TinyHtml.createFrom('tr');
  tr.addClass('text-center');

  // Tokens Base
  const tdTokens = TinyHtml.createFrom('td');
  tdTokens.addClass('text-center dice-exp');

  /** @type {TinyHtml<HTMLElement>[]} */
  const result = [];
  /** @type {TinyHtml<HTMLElement>[]} */
  const rawResult = [];
  let rawMode = true;

  // Tokens
  step.tokens.slice(0, DICE_TOKEN_LIMIT).forEach((t, index) => {
    const item = TinyHtml.createFrom('span', {
      class: `badge bg-${step.diceTokenSlots.indexOf(index) < 0 ? 'secondary' : 'primary'} mx-1`,
    }).setText(t);
    result.push(item);
  });

  // Raw Tokens
  step.rawTokens.slice(0, DICE_TOKEN_LIMIT).forEach((t, index) => {
    const item = TinyHtml.createFrom('span', {
      class: `badge bg-${step.rawDiceTokenSlots.indexOf(index) < 0 ? 'secondary' : 'primary'} mx-1`,
    })
      .setText(t)
      .setAttr('title', step.rawTokensP[index]);
    Tooltip(item);
    rawResult.push(item);
  });

  tdTokens.append(...rawResult);

  // Token change viewer
  tdTokens.on('click', () => {
    tdTokens.empty();
    if (rawMode) {
      rawMode = false;
      rawResult.forEach((item) => item.data('BootstrapToolTip')?.hide());
      tdTokens.append(...result);
    } else {
      rawMode = true;
      result.forEach((item) => item.data('BootstrapToolTip')?.hide());
      tdTokens.append(...rawResult);
    }
  });

  // Total
  const tdResult = TinyHtml.createFrom('td');
  tdResult.setHtml(`<span class="fw-bold">${step.total}</span>`);

  // Add tds
  tr.append(tdTokens);
  tr.append(tdResult);
  return tr;
};

/**
 * @param {import('tiny-essentials/libs/html/TinyHtml').TinyHtmlAny} $totalBaseNumber
 * @param {import('tiny-essentials/libs/math/TinySimpleDice').ApplyDiceModifiersResult} data
 * @param {import('./diceSafety.mjs').PageGroup} [group] - Page group shared with the 3D preview.
 * @returns {NodeJS.Timeout}
 */
export const createDiceResults = (
  $totalBaseNumber,
  data,
  group = createPageGroup(),
  callback = () => undefined,
) => {
  /**
   * Insert Total Value (Bootstrap 5 styled display)
   */
  const insertTotal = () => {
    const { final, steps } = data;
    $totalBaseNumber.empty();

    // Create main container
    const container = TinyHtml.createFrom('div');
    container.addClass('card', 'shadow-sm', 'mt-3');

    // Card body
    const body = TinyHtml.createFrom('div');
    body.addClass('card-body');
    container.append(body);

    // Total display
    $totalBaseNumber.append(String(final));

    const tableWrapper = TinyHtml.createFrom('div');
    tableWrapper.addClass('table-responsive');
    body.append(tableWrapper);

    // Table for steps
    const table = TinyHtml.createFrom('table');
    table.addClass('table', 'table-striped', 'table-bordered', 'align-middle', 'm-0');
    tableWrapper.append(table);
    body.append(tableWrapper);

    const thead = TinyHtml.createFrom('thead');
    thead.setHtml(`
    <tr class="text-center">
      <th scope="col">Expression Tokens</th>
      <th scope="col">Result</th>
    </tr>
  `);
    table.append(thead);

    const tbody = TinyHtml.createFrom('tbody');
    table.append(tbody);

    // A roll may have thousands of steps (one per die). Rendering them all at
    // once would lock the tab, so the table is paged just like the dice.
    const $status = TinyHtml.createFrom('div', {
      class: 'small text-body-secondary text-center mt-2',
    });

    /**
     * Renders one page of the expression table.
     *
     * @param {number} [page=1] - Page to render (1 based).
     * @returns {void}
     */
    const renderSteps = (page = 1) => {
      tbody.empty();

      const start = (page - 1) * DICE_STEP_PAGE_SIZE;
      const slice = steps.slice(start, start + DICE_STEP_PAGE_SIZE);

      for (const step of slice) tbody.append(createDiceResultRow(step));

      if (steps.length === 0) {
        $status.setText('');
        return;
      }

      const first = start + 1;
      const last = Math.min(steps.length, start + slice.length);
      $status.setText(`Showing ${first}-${last} of ${steps.length} steps.`);
    };

    const pager = createPager((page) => renderSteps(page), { className: 'mt-2', group });

    // Insert into page
    body.append(pager.element, $status);
    $totalBaseNumber.append(container);

    group.reset();
    pager.render(Math.ceil(steps.length / DICE_STEP_PAGE_SIZE), 1);
    renderSteps(1);
  };

  return setTimeout(() => {
    insertTotal();
    callback();
  }, 2000);
};

/**
 * Generate a random ID.
 * @param {number} [length=8] - Length of the generated ID.
 * @returns {string} Randomly generated ID.
 */
function generateRandomId(length = 8) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let id = '';
  for (let i = 0; i < length; i++) {
    id += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return id;
}

/**
 * @param {DiceSpecialData} data - Dice roll payload.
 */
export const createDiceSpecialHtml = (data) => {
  const client = getClient();
  const $root = TinyHtml.createFrom('div');

  // Never trust the amount of dice stored in the history: a single entry may
  // hold thousands of them and each one is six 3D faces. The viewer keeps a
  // single page of cubes in the DOM and pages through the rest.
  const group = createPageGroup();
  const viewer = createDiceViewer(
    (area) => {
      const instance = new TinyDices(area);

      const skin = data.skin;
      if (isJsonObject(skin)) {
        if (skin.img) instance.bgImg = skin.img;
        if (skin.bg) instance.bgSkin = skin.bg;
        if (skin.selectionBg) instance.selectionBgSkin = skin.selectionBg;
        if (skin.selectionText) instance.selectionTextSkin = skin.selectionText;
        if (skin.border) instance.borderSkin = skin.border;
        if (skin.text) instance.textSkin = skin.text;
      }

      return instance;
    },
    { group },
  );

  const $totalBaseNumber = TinyHtml.createFrom('div').setText(0);
  const $idBase = TinyHtml.createFrom('small');
  if (typeof data.id === 'string') $idBase.setText(data.id);

  const $totalBase = TinyHtml.createFrom('center', { class: 'fw-bold mt-3' }).append(
    $totalBaseNumber,
    $idBase,
  );

  viewer.setDice(data.results, data.canZero);

  const user = client.getUsers()[data.userId] ?? null;
  const date = data.date instanceof Date ? data.date : data.date ? new Date(data.date) : null;

  /** @param {Date} date */
  function formatDate24h(date) {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();

    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');

    return `${day}/${month}/${year} ${hours}:${minutes}:${seconds}`;
  }

  // The observation is the reason typed by the player. It is optional, so an
  // empty string (the default) simply renders nothing.
  const observation = typeof data.observation === 'string' ? data.observation.trim() : '';

  $root.append(
    TinyHtml.createFrom('center', { class: 'fw-bold mb-2' }).append(
      TinyHtml.createFrom('h3').setText(user?.nickname ?? data.userId),
      date ? TinyHtml.createFrom('h5').setText(formatDate24h(date)) : null,
    ),
    observation.length > 0
      ? TinyHtml.createFrom('div', { class: 'alert alert-primary py-1 px-2 small text-center' }).setText(
          observation,
        )
      : null,
    viewer.element,
    $totalBase,
  );

  /** @type {import('tiny-essentials/libs/math/TinySimpleDice').ApplyDiceModifiersResult|null} */
  let diceResult = null;
  let errorMsg = '';
  try {
    diceResult = TinySimpleDice.applyModifiers(data.results, data.modifiers ?? []);
  } catch (err) {
    errorMsg = /** @type {Error} */ (err).message;
    diceResult = null;
  }

  if (diceResult) createDiceResults($totalBaseNumber, diceResult, group);
  else $totalBaseNumber.setText(errorMsg).addClass('text-danger');

  return $root;
};

/**
 * @param {Parameters<typeof createDiceSpecialHtml>[0]} data - Dice roll payload.
 */
export const openDiceSpecialModal = (data) => {
  // Start modal
  tinyLib.modal({
    title: 'Dice Roll Result',
    dialog: 'modal-lg',
    id: `dice-roll-${generateRandomId()}`,
    body: createDiceSpecialHtml(data),
  });
};

export const openTinyDices = () => {
  // Root
  const $root = TinyHtml.createFrom('div');
  const $formRow = TinyHtml.createFrom('div').addClass('row g-3');

  const $totalBaseNumber = TinyHtml.createFrom('div').setText(0);
  const $idBase = TinyHtml.createFrom('small');
  const $totalBase = TinyHtml.createFrom('center', { class: 'fw-bold mt-3' }).append(
    $totalBaseNumber,
    $idBase,
  );

  // Config
  /** @type {DiceFormConfig} */
  const tinyCfg = {
    isOnline: isOnline(),
    data: /** @type {DiceSkin} */ ({}),
    rateLimit: {},
  };

  if (tinyCfg.isOnline) {
    const client = getClient();
    tinyCfg.data = client.getDice() || {};
    const ratelimit = client.getRateLimit() || { dice: {}, size: {} };
    if (isJsonObject(ratelimit.dice)) tinyCfg.rateLimit = ratelimit.dice;
  } else {
    tinyCfg.data.img = tinyLs.getItem(`tiny-dice-img`) || undefined;
    tinyCfg.data.bg = tinyLs.getItem(`tiny-dice-bg`) || 'white';
    tinyCfg.data.text = tinyLs.getItem(`tiny-dice-text`) || 'black';
    tinyCfg.data.border = tinyLs.getItem(`tiny-dice-border`) || '2px solid rgba(0, 0, 0, 0.05)';
    tinyCfg.data.selectionBg = tinyLs.getItem(`tiny-dice-selection-bg`) || 'black';
    tinyCfg.data.selectionText = tinyLs.getItem(`tiny-dice-selection-text`) || 'white';
  }

  /**
   * Form template
   * @type {Record<string, TinyHtml<HTMLElement>>}
   */
  const configs = {};
  /** @param {string} id @param {string} text */
  const genLabel = (id, text) =>
    TinyHtml.createFrom('label')
      .addClass('form-label')
      .setAttr('for', `tiny-dice_${id}`)
      .setText(text);

  /** @param {string} id @param {string} type @param {string|number} value @param {string|number} min */
  const genInput = (id, type, value, min) =>
    TinyHtml.createFrom('input')
      .addClass('form-control text-center')
      .setAttr({ id: `tiny-dice_${id}`, type, min })
      .setAttr('placeholder', min)
      .setVal(value ?? '');

  /** @returns {[TinyHtml<HTMLElement>, TinyHtml<HTMLElement>]} */
  /** @param {string} id @param {string} text @param {string} type @param {string|number} value @param {string|number} min */
  const genConfig = (id, text, type, value, min) => {
    configs[id] = genInput(id, type, value, min);
    return [genLabel(id, text), configs[id]];
  };

  // Form
  const $perDieConfig = genConfig(
    'perDieValues',
    'Per-Die Values',
    'text',
    'd6',
    'e.g.: 6, (0 | 1 | d6) + d6 + 1',
  );
  const $perDieCol = TinyHtml.createFrom('div').addClass('col-md-12').append($perDieConfig);

  $perDieConfig[1].on('keydown', (/** @type {Event} */ e) => {
    if (/** @type {KeyboardEvent} */ (e).key === 'Enter') {
      e.preventDefault();
      $rollButton.trigger('click');
    }
  });

  const $allow0input = TinyHtml.createFrom('input')
    .addClass('form-check-input')
    .setAttr({ type: 'checkbox', id: 'tiny-dice_allow0' });
  const $allow0Col = TinyHtml.createFrom('div')
    .addClass('d-flex justify-content-center align-items-center mt-2')
    .append(
      TinyHtml.createFrom('div')
        .addClass('form-check')
        .append(
          $allow0input,
          TinyHtml.createFrom('label')
            .addClass('form-check-label')
            .setAttr('for', 'tiny-dice_allow0')
            .setText('Allow zero values'),
        ),
    );

  // Optional reason of the roll, stored with the result.
  const $observationInput = TinyHtml.createFrom('input').addClass('form-control').setAttr({
    type: 'text',
    id: 'tiny-dice_observation',
    placeholder: 'Why are you rolling? (optional)',
    maxlength: '200',
  });

  $formRow.append(
    $perDieCol,
    TinyHtml.createFrom('div')
      .addClass('col-md-12')
      .append(genLabel('observation', 'Observation'), $observationInput),
  );

  // Roll button
  const $rollButton = tinyLib.bs.button('primary w-100 mb-4 mt-2').setText('Roll Dice');

  // Add container
  const $diceError = TinyHtml.createFrom('div');
  /** @type {Array<[string, string]>} */
  const readSkinValues = [
    ['bgSkin', 'bg'],
    ['textSkin', 'text'],
    ['borderSkin', 'border'],
    ['bgImg', 'img'],
    ['selectionBgSkin', 'selectionBg'],
    ['selectionTextSkin', 'selectionText'],
  ];

  // TinyDices logic
  const pageGroup = createPageGroup();
  const diceViewer = createDiceViewer((area) => new TinyDices(area), { group: pageGroup });
  const dice = diceViewer.dice;
  /** @type {ReturnType<typeof setTimeout>|null} */
  let updateTotalBase = null;

  /**
   * Renders a roll error exactly like the dice history does.
   *
   * The expression is typed by hand, so a parse error is expected and must be
   * shown to the visitor instead of escaping as an uncaught exception.
   *
   * @param {unknown} err - Error thrown while parsing or applying the roll.
   * @returns {void}
   */
  const showDiceError = (err) => {
    if (updateTotalBase) {
      clearTimeout(updateTotalBase);
      updateTotalBase = null;
    }

    diceViewer.clear();
    $idBase.setText('');
    $totalBaseNumber
      .removeClass('text-success')
      .addClass('text-danger')
      .setText(err instanceof Error ? err.message : String(err));
  };

  $rollButton.on('click', async () => {
    // Get values
    const perDieRaw = String(configs.perDieValues.val() ?? '').trim();

    /** @type {ReturnType<typeof TinySimpleDice.parseString>} */
    let parsedPerDie;

    /** @type {number[]} */
    const sidesAmount = [];

    try {
      parsedPerDie = TinySimpleDice.parseString(perDieRaw);
      parsedPerDie.sides.forEach((item) => {
        for (let i = 0; i < item.count; i++) sidesAmount.push(item.sides);
      });
    } catch (err) {
      showDiceError(err);
      return;
    }

    const perDieRaw2 = sidesAmount.join(', ');
    const perDie = perDieRaw2.length > 0 ? perDieRaw2 : null;

    // Can Zero
    const canZero = $allow0input.is(':checked');

    // Refuse absurd rolls before touching the DOM: every die is a 3D cube
    // made of six animated faces.
    if (Number.isFinite(DICE_ROLL_LIMIT) && sidesAmount.length > DICE_ROLL_LIMIT) {
      showDiceError(
        new Error(
          `This roll has ${diceCountLabel(sidesAmount.length)} but the limit is ` +
            `${diceCountLabel(DICE_ROLL_LIMIT)} per roll.`,
        ),
      );
      return;
    }

    // Prepare total base and reset timeout
    $totalBaseNumber.removeClass('text-danger').setText(0);
    if (updateTotalBase) {
      clearTimeout(updateTotalBase);
      updateTotalBase = null;
    }

    // Offline
    if (!tinyCfg.isOnline) {
      // Roll the values first and only then render the preview, so the
      // amount of 3D cubes never depends on the expression typed.
      /** @type {number[]} */
      const diceResults = sidesAmount.map((sides) => dice.rollNumber(sides, canZero));

      /** @type {import('tiny-essentials/libs/math/TinySimpleDice').ApplyDiceModifiersResult} */
      let diceResult;
      try {
        diceResult = TinySimpleDice.applyModifiers(diceResults, parsedPerDie.modifiers);
      } catch (err) {
        showDiceError(err);
        return;
      }

      diceViewer.setDice(
        diceResults.map((value, index) => ({ value, sides: sidesAmount[index] })),
        canZero,
      );
      updateTotalBase = createDiceResults($totalBaseNumber, diceResult, pageGroup, () => {
        updateTotalBase = null;
      });
    }
    // Online
    else {
      const client = getClient();
      // Prepare data
      const diceParse = dice.parseRollConfig(perDie ?? '');
      const sides = [];
      for (const index in diceParse) sides.push(diceParse[index]);

      // Get result
      $rollButton.addProp('disabled').addClass('disabled');
      const result = await client.rollDice(
        sides,
        canZero,
        parsedPerDie.modifiers,
        String($observationInput.val() ?? '').trim(),
      );
      $idBase.setText(result.id);
      $rollButton.removeProp('disabled').removeClass('disabled');

      // Proccess Results
      if (!result.error) {
        if (
          Array.isArray(result.results) &&
          result.results.every(
            (/** @type {DiceRollResult} */ item) =>
              typeof item.value === 'number' && typeof item.sides === 'number',
          )
        ) {
          /** @type {import('tiny-essentials/libs/math/TinySimpleDice').ApplyDiceModifiersResult} */
          let diceResult;
          try {
            diceResult = TinySimpleDice.applyModifiers(result.results, parsedPerDie.modifiers);
          } catch (err) {
            showDiceError(err);
            return;
          }

          $totalBaseNumber.removeClass('text-danger');
          diceViewer.setDice(result.results, canZero);
          updateTotalBase = createDiceResults($totalBaseNumber, diceResult, pageGroup, () => {
            updateTotalBase = null;
          });
        }
      } else showDiceError(result.msg);
    }
  });

  // Skin form
  /** @param {string} label @param {string} id @param {string} placeholder @param {string|undefined|null} value */
  const createInputField = (label, id, placeholder, value) => {
    configs[id] = TinyHtml.createFrom('input')
      .addClass('form-control text-center')
      .setAttr({ type: 'text', placeholder })
      .setVal(value ?? '');

    return TinyHtml.createFrom('div')
      .addClass('col-md-4 text-center')
      .append(
        TinyHtml.createFrom('label').addClass('form-label').setAttr('for', id).setText(label),
        configs[id],
      );
  };

  configs.bgImg = TinyHtml.createFrom('input')
    .addClass('form-control')
    .addClass('d-none')
    .setAttr('type', 'text')
    .setVal(tinyCfg.data.img ?? '');
  const bgImgUploadButton = tinyLib.bs.button('info w-100');
  const uploadImgButton = tinyLib.upload.img(
    bgImgUploadButton.setText('Select Image').on('contextmenu', (e) => {
      e.preventDefault();
      configs.bgImg.setVal('').removeClass('text-danger').trigger('change');
    }),
    /**
     * @param {Error|null} err
     * @param {string|null} dataUrl
     */
    (err, dataUrl) => {
      console.log(`[dice-file] [upload] Image length: ${dataUrl?.length ?? 0}`);

      // Error
      bgImgUploadButton.removeClass('text-danger');
      if (err) {
        console.error(err);
        bgImgUploadButton.addClass('text-danger');
        return;
      }

      const maxSize = tinyCfg.rateLimit.img || 0;
      const base64String = (dataUrl ?? '').split(',')[1] ?? '';
      const padding = (base64String.match(/=+$/) || [''])[0].length;
      const sizeInBytes = (base64String.length * 3) / 4 - padding;

      /** @param {number} tinyBytes */
      const convertToMb = (tinyBytes) => `${(tinyBytes / (1024 * 1024)).toFixed(2)} MB`;
      console.log(`[dice-file] [upload] Image size: ${convertToMb(sizeInBytes)}`);
      console.log(`[dice-file] [upload] Upload limit: ${convertToMb(maxSize)}`);

      // Big Image
      $diceError.empty();
      if (maxSize > 0 && sizeInBytes > maxSize) {
        bgImgUploadButton.addClass('text-danger');
        tinyLib.alert(
          String($diceError),
          'danger',
          'bi bi-exclamation-triangle-fill',
          `Image is too large: ${convertToMb(sizeInBytes)} (max allowed: ${convertToMb(maxSize)})`,
        );
        return;
      }

      // OK
      configs.bgImg
        .setVal(dataUrl ?? '')
        .removeClass('text-danger')
        .trigger('change');
    },
  );

  const importDiceButton = tinyLib.upload.json(
    tinyLib.bs.button('info w-100').setText('Import'),
    (err, jsonData) => {
      // Error
      if (err) {
        console.error(err);
        alert(err.message);
        return;
      }

      // Insert data
      if (isJsonObject(jsonData) && isJsonObject(jsonData.data)) {
        for (const index in readSkinValues) {
          const readSkinData = readSkinValues[index];
          const name = readSkinData[1];
          const item = jsonData.data[name];
          if (typeof item === 'string' || typeof item === 'number') {
            const newValue =
              typeof tinyCfg.rateLimit[name] !== 'number' ||
              String(item).length <= tinyCfg.rateLimit[name]
                ? item
                : null;
            configs[readSkinData[0]].setVal(newValue).trigger('change');
          }
        }
      }
    },
  );

  const $formRow2 = TinyHtml.createFrom('div', { class: 'd-none' })
    .addClass('row g-3 mb-4')
    .append(
      // Background skin
      createInputField('Background Skin', 'bgSkin', 'e.g. red or rgb(200,0,0)', tinyCfg.data.bg),
      // Text skin
      createInputField('Text Skin', 'textSkin', 'e.g. white or #fff', tinyCfg.data.text),
      // Border skin
      createInputField(
        'Border Skin',
        'borderSkin',
        'e.g. 2px solid rgba(255, 255, 255, 0.2)',
        tinyCfg.data.border,
      ),
      // Bg skin
      createInputField(
        'Select Bg Skin',
        'selectionBgSkin',
        'e.g. black or #000',
        tinyCfg.data.selectionBg,
      ),
      // Text skin
      createInputField(
        'Select Text Skin',
        'selectionTextSkin',
        'e.g. white or #fff',
        tinyCfg.data.selectionText,
      ),
      // Image upload
      configs.bgImg,
      TinyHtml.createFrom('div', { class: 'col-md-4 text-center' }).append(
        TinyHtml.createFrom('label').addClass('form-label').setText('Custom Image'),
        uploadImgButton,
      ),
      // Export
      TinyHtml.createFrom('div', { class: 'col-md-6' }).append(
        tinyLib.bs
          .button('info w-100')
          .setText('Export')
          .on('click', () => {
            // Data base
            /** @type {DiceSkinFile} */
            const fileData = { data: {} };
            for (const index in readSkinValues) {
              const readSkinData = readSkinValues[index];
              fileData.data[readSkinData[1]] = String(configs[readSkinData[0]].val() ?? '').trim();
            }

            // Date
            fileData.date = Date.now();
            // Save
            saveAs(
              new Blob([JSON.stringify(fileData)], { type: 'text/plain' }),
              `tiny_dice_skin_ponydriland.json`,
            );
          }),
      ),
      // Import
      TinyHtml.createFrom('div', { class: 'col-md-6' }).append(importDiceButton),
    );

  /** @param {string} where @param {string} dataName @param {string|null} value */
  const updateDiceData = (where, dataName, value) => {
    /** @type {Record<string, string|null>} */ (/** @type {unknown} */ (dice))[where] = value;
    if (!tinyIo.client) {
      if (value) tinyLs.setItem(`tiny-dice-${dataName}`, value);
      else tinyLs.removeItem(`tiny-dice-${dataName}`);
    }
    dice.updateDicesSkin();
  };

  for (const index in readSkinValues) {
    const tinySkin = configs[readSkinValues[index][0]];
    tinySkin.on('change', () => {
      updateDiceData(
        readSkinValues[index][0],
        readSkinValues[index][1],
        String(tinySkin.val() ?? '').trim() || null,
      );
    });
  }

  const updateAllSkins = () => {
    for (const index in readSkinValues) configs[readSkinValues[index][0]].trigger('change');
  };

  // Root insert
  $root.append(TinyHtml.createFrom('center').append($formRow), $allow0Col, $formRow2);

  // Main button of the skin editor
  const $applyBtn = tinyLib.bs.button('success w-100').setText('Edit Skin Data');
  $applyBtn.on('click', async () => {
    // Show content
    if ($formRow2.hasClass('d-none')) {
      $applyBtn.setText(tinyIo.client ? 'Apply Dice Skins' : 'Hide Skin Data');
    }
    // Hide Content
    else {
      $applyBtn.setText('Edit Skin Data');
      if (tinyCfg.isOnline) {
        const client = getClient();
        updateAllSkins();

        // Disable buttons
        $applyBtn.addProp('disabled').addClass('disabled');
        /** @type {Record<string, string>} */
        const diceSkin = {};
        importDiceButton.addProp('disabled').addClass('disabled');
        uploadImgButton.addProp('disabled').addClass('disabled');

        // Send dice data
        for (const index in readSkinValues)
          diceSkin[readSkinValues[index][1]] = String(
            configs[readSkinValues[index][0]].addProp('disabled').addClass('disabled').val() ?? '',
          ).trim();

        const result = await client.setAccountDice(diceSkin);
        if (result.error) $totalBaseNumber.addClass('text-danger').setText(result.msg);
        else {
          $totalBaseNumber.removeClass('text-danger').setText(0);
          client.setDice(diceSkin);
        }

        // Enable buttons again
        for (const index in readSkinValues)
          configs[readSkinValues[index][0]].removeProp('disabled').removeClass('disabled');
        uploadImgButton.removeProp('disabled').removeClass('disabled');
        importDiceButton.removeProp('disabled').removeClass('disabled');
        $applyBtn.removeProp('disabled').removeClass('disabled');
      }
    }
    // Change class mode
    $formRow2.toggleClass('d-none');
  });

  $root.append($applyBtn, $rollButton, $diceError, diceViewer.element, $totalBase);
  updateAllSkins();
  dice.roll([0, 0, 0]);

  // Start modal
  tinyLib.modal({
    title: 'Dice Roll',
    dialog: 'modal-lg',
    id: 'dice-roll',
    body: $root,
  });
};
