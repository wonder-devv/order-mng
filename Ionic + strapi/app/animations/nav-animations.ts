import { AnimationController, Animation} from '@ionic/angular';


export const enterAnimation = (baseEl: HTMLElement, opts?: any): Animation => {
    // animation variables
    const animationCtrl = new AnimationController();

    const animationFadeIn = animationCtrl.create().addElement(opts.enteringEl).duration(300)
        .fromTo('opacity', 0, 1);
    const animationFadeOut = () => {
        const rootAnimation = animationCtrl.create().addElement(opts.enteringEl) .duration(300)
            .fromTo('opacity', '0', '1');

        const leavingAnimation = animationCtrl.create().addElement(opts.leavingEl).duration(300)
            .fromTo('opacity', '1', '0');

        return animationCtrl.create().addAnimation([rootAnimation, leavingAnimation]);
    };

    const animationSlideIn = () => {
        const rootAnimation = animationCtrl.create().addElement(opts.enteringEl) .duration(500)
            .fromTo('transform', 'translateX(100%)', 'translateX(0%)')
            .fromTo('opacity', '1', '1');

        const leavingAnimation = animationCtrl.create().addElement(opts.leavingEl).duration(500)
            .fromTo('transform', 'translateX(0)', 'translateX(-20%)')
            .fromTo('filter', 'brightness(.6)', 'brightness(.6)');

        return animationCtrl.create().addAnimation([rootAnimation, leavingAnimation]);
    };
    const animationSlideOut = () => {
        const rootAnimation = animationCtrl.create().addElement(opts.enteringEl) .duration(600)
            .fromTo('filter', 'brightness(0.3)', 'brightness(1)')
            .fromTo('transform', 'translateX(-20%)', 'translateX(0)')
            .fromTo('opacity', '1', '1');

        const leavingAnimation = animationCtrl.create().addElement(opts.leavingEl).duration(500)
            .fromTo('transform', 'translateX(0)', 'translateX(100%)');

        return animationCtrl.create().addAnimation([rootAnimation, leavingAnimation]);
    };

    const animationSlideTopIn = () => {
        const rootAnimation = animationCtrl.create().addElement(opts.enteringEl) .duration(500)
            .fromTo('transform', 'translateY(100%)', 'translateY(0%)')
            .fromTo('opacity', '1', '1');

        const leavingAnimation = animationCtrl.create().addElement(opts.leavingEl).duration(500)
            .fromTo('transform', 'translateY(0)', 'translateY(-20%)')
            .fromTo('filter', 'brightness(.6)', 'brightness(.6)');

        return animationCtrl.create().addAnimation([rootAnimation, leavingAnimation]);
    };
    const animationSlideTopOut = () => {
        const rootAnimation = animationCtrl.create().addElement(opts.enteringEl) .duration(600)
            .fromTo('filter', 'brightness(0.3)', 'brightness(1)')
            .fromTo('transform', 'translateY(-20%)', 'translateY(0)')
            .fromTo('opacity', '1', '1');

        const leavingAnimation = animationCtrl.create().addElement(opts.leavingEl).duration(500)
            .fromTo('transform', 'translateY(0)', 'translateY(100%)');

        return animationCtrl.create().addAnimation([rootAnimation, leavingAnimation]);
    };


    // using animation by page name
    switch (opts.leavingEl.localName) {
        case 'app-anywhere':
        case 'app-order-performing':
            return opts.direction === 'forward' ? animationSlideTopIn() : animationSlideTopOut();
    }

    switch (opts.enteringEl.localName) {
        case 'app-home':
        case 'app-cart':
        case 'app-history':
        case 'app-main':
        case 'app-role':
            return opts.direction === 'forward' ? animationFadeIn : animationSlideOut();
        case 'app-anywhere':
        case 'app-order-performing':
            return opts.direction === 'forward' ? animationSlideTopIn() : animationSlideTopOut();
        default:
            return opts.direction === 'forward' ? animationSlideIn() : animationSlideOut();
    }
};
