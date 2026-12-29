// ===========================================================
// Chess Move Coach
//  - small launcher button (panel stays closed until you click it)
//  - lives in a Shadow DOM, so Lichess's own styles can't break it
//  - tabs: Coach (best moves) | Opening (recommendation) | Score (match counter)
// ===========================================================

const CMC_OPENINGS = [{"side":"w","kind":"open","name":"London System","sans":["d4","d5","Bf4","Nf6","e3","e6","Nf3","Bd6","Bg3","O-O","Nbd2","c5","c3","Nc6","Bd3","b6","Ne5","Bb7","O-O","Qc7"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR","m":"d7d5"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR","m":"c1f4"},{"f":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR","m":"g8f6"},{"f":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR","m":"e2e3"},{"f":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR","m":"e7e6"},{"f":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/4PN2/PPP2PPP/RN1QKB1R","m":"g1f3"},{"f":"rnbqk2r/ppp2ppp/3bpn2/3p4/3P1B2/4PN2/PPP2PPP/RN1QKB1R","m":"f8d6"},{"f":"rnbqk2r/ppp2ppp/3bpn2/3p4/3P4/4PNB1/PPP2PPP/RN1QKB1R","m":"f4g3"},{"f":"rnbq1rk1/ppp2ppp/3bpn2/3p4/3P4/4PNB1/PPP2PPP/RN1QKB1R","m":"e8g8"},{"f":"rnbq1rk1/ppp2ppp/3bpn2/3p4/3P4/4PNB1/PPPN1PPP/R2QKB1R","m":"b1d2"},{"f":"rnbq1rk1/pp3ppp/3bpn2/2pp4/3P4/4PNB1/PPPN1PPP/R2QKB1R","m":"c7c5"},{"f":"rnbq1rk1/pp3ppp/3bpn2/2pp4/3P4/2P1PNB1/PP1N1PPP/R2QKB1R","m":"c2c3"},{"f":"r1bq1rk1/pp3ppp/2nbpn2/2pp4/3P4/2P1PNB1/PP1N1PPP/R2QKB1R","m":"b8c6"},{"f":"r1bq1rk1/pp3ppp/2nbpn2/2pp4/3P4/2PBPNB1/PP1N1PPP/R2QK2R","m":"f1d3"},{"f":"r1bq1rk1/p4ppp/1pnbpn2/2pp4/3P4/2PBPNB1/PP1N1PPP/R2QK2R","m":"b7b6"},{"f":"r1bq1rk1/p4ppp/1pnbpn2/2ppN3/3P4/2PBP1B1/PP1N1PPP/R2QK2R","m":"f3e5"},{"f":"r2q1rk1/pb3ppp/1pnbpn2/2ppN3/3P4/2PBP1B1/PP1N1PPP/R2QK2R","m":"c8b7"},{"f":"r2q1rk1/pb3ppp/1pnbpn2/2ppN3/3P4/2PBP1B1/PP1N1PPP/R2Q1RK1","m":"e1g1"},{"f":"r4rk1/pbq2ppp/1pnbpn2/2ppN3/3P4/2PBP1B1/PP1N1PPP/R2Q1RK1","m":"d8c7"}]},{"side":"w","kind":"open","name":"Ruy Lopez (Breyer)","sans":["e4","e5","Nf3","Nc6","Bb5","a6","Ba4","Nf6","O-O","Be7","Re1","b5","Bb3","d6","c3","O-O","h3","Nb8","d4","Nbd7"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR","m":"e7e5"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"g1f3"},{"f":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"b8c6"},{"f":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R","m":"f1b5"},{"f":"r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R","m":"a7a6"},{"f":"r1bqkbnr/1ppp1ppp/p1n5/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R","m":"b5a4"},{"f":"r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R","m":"g8f6"},{"f":"r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQ1RK1","m":"e1g1"},{"f":"r1bqk2r/1pppbppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQ1RK1","m":"f8e7"},{"f":"r1bqk2r/1pppbppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQR1K1","m":"f1e1"},{"f":"r1bqk2r/2ppbppp/p1n2n2/1p2p3/B3P3/5N2/PPPP1PPP/RNBQR1K1","m":"b7b5"},{"f":"r1bqk2r/2ppbppp/p1n2n2/1p2p3/4P3/1B3N2/PPPP1PPP/RNBQR1K1","m":"a4b3"},{"f":"r1bqk2r/2p1bppp/p1np1n2/1p2p3/4P3/1B3N2/PPPP1PPP/RNBQR1K1","m":"d7d6"},{"f":"r1bqk2r/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1","m":"c2c3"},{"f":"r1bq1rk1/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1","m":"e8g8"},{"f":"r1bq1rk1/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N1P/PP1P1PP1/RNBQR1K1","m":"h2h3"},{"f":"rnbq1rk1/2p1bppp/p2p1n2/1p2p3/4P3/1BP2N1P/PP1P1PP1/RNBQR1K1","m":"c6b8"},{"f":"rnbq1rk1/2p1bppp/p2p1n2/1p2p3/3PP3/1BP2N1P/PP3PP1/RNBQR1K1","m":"d2d4"},{"f":"r1bq1rk1/2pnbppp/p2p1n2/1p2p3/3PP3/1BP2N1P/PP3PP1/RNBQR1K1","m":"b8d7"}]},{"side":"w","kind":"open","name":"Italian (Giuoco Pianissimo)","sans":["e4","e5","Nf3","Nc6","Bc4","Bc5","c3","Nf6","d3","d6","O-O","O-O","Re1","a6","Bb3","Ba7","h3","h6","Nbd2","Re8"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR","m":"e7e5"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"g1f3"},{"f":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"b8c6"},{"f":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R","m":"f1c4"},{"f":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R","m":"f8c5"},{"f":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R","m":"c2c3"},{"f":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R","m":"g8f6"},{"f":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R","m":"d2d3"},{"f":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R","m":"d7d6"},{"f":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1","m":"e1g1"},{"f":"r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1","m":"e8g8"},{"f":"r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQR1K1","m":"f1e1"},{"f":"r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQR1K1","m":"a7a6"},{"f":"r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP3PPP/RNBQR1K1","m":"c4b3"},{"f":"r1bq1rk1/bpp2ppp/p1np1n2/4p3/4P3/1BPP1N2/PP3PPP/RNBQR1K1","m":"c5a7"},{"f":"r1bq1rk1/bpp2ppp/p1np1n2/4p3/4P3/1BPP1N1P/PP3PP1/RNBQR1K1","m":"h2h3"},{"f":"r1bq1rk1/bpp2pp1/p1np1n1p/4p3/4P3/1BPP1N1P/PP3PP1/RNBQR1K1","m":"h7h6"},{"f":"r1bq1rk1/bpp2pp1/p1np1n1p/4p3/4P3/1BPP1N1P/PP1N1PP1/R1BQR1K1","m":"b1d2"},{"f":"r1bqr1k1/bpp2pp1/p1np1n1p/4p3/4P3/1BPP1N1P/PP1N1PP1/R1BQR1K1","m":"f8e8"}]},{"side":"w","kind":"open","name":"Queen's Gambit Declined","sans":["d4","d5","c4","e6","Nc3","Nf6","Bg5","Be7","e3","O-O","Nf3","h6","Bh4","b6","cxd5","Nxd5","Bxe7","Qxe7","Nxd5","exd5"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR","m":"d7d5"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR","m":"c2c4"},{"f":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR","m":"e7e6"},{"f":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR","m":"b1c3"},{"f":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR","m":"g8f6"},{"f":"rnbqkb1r/ppp2ppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR","m":"c1g5"},{"f":"rnbqk2r/ppp1bppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR","m":"f8e7"},{"f":"rnbqk2r/ppp1bppp/4pn2/3p2B1/2PP4/2N1P3/PP3PPP/R2QKBNR","m":"e2e3"},{"f":"rnbq1rk1/ppp1bppp/4pn2/3p2B1/2PP4/2N1P3/PP3PPP/R2QKBNR","m":"e8g8"},{"f":"rnbq1rk1/ppp1bppp/4pn2/3p2B1/2PP4/2N1PN2/PP3PPP/R2QKB1R","m":"g1f3"},{"f":"rnbq1rk1/ppp1bpp1/4pn1p/3p2B1/2PP4/2N1PN2/PP3PPP/R2QKB1R","m":"h7h6"},{"f":"rnbq1rk1/ppp1bpp1/4pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R","m":"g5h4"},{"f":"rnbq1rk1/p1p1bpp1/1p2pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R","m":"b7b6"},{"f":"rnbq1rk1/p1p1bpp1/1p2pn1p/3P4/3P3B/2N1PN2/PP3PPP/R2QKB1R","m":"c4d5"},{"f":"rnbq1rk1/p1p1bpp1/1p2p2p/3n4/3P3B/2N1PN2/PP3PPP/R2QKB1R","m":"f6d5"},{"f":"rnbq1rk1/p1p1Bpp1/1p2p2p/3n4/3P4/2N1PN2/PP3PPP/R2QKB1R","m":"h4e7"},{"f":"rnb2rk1/p1p1qpp1/1p2p2p/3n4/3P4/2N1PN2/PP3PPP/R2QKB1R","m":"d8e7"},{"f":"rnb2rk1/p1p1qpp1/1p2p2p/3N4/3P4/4PN2/PP3PPP/R2QKB1R","m":"c3d5"},{"f":"rnb2rk1/p1p1qpp1/1p5p/3p4/3P4/4PN2/PP3PPP/R2QKB1R","m":"e6d5"}]},{"side":"w","kind":"open","name":"Scotch Game (Mieses)","sans":["e4","e5","Nf3","Nc6","d4","exd4","Nxd4","Nf6","Nxc6","bxc6","e5","Qe7","Qe2","Nd5","c4","Ba6","b3","g5","Bb2","Bg7"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR","m":"e7e5"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"g1f3"},{"f":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"b8c6"},{"f":"r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R","m":"d2d4"},{"f":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R","m":"e5d4"},{"f":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R","m":"f3d4"},{"f":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R","m":"g8f6"},{"f":"r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPP2PPP/RNBQKB1R","m":"d4c6"},{"f":"r1bqkb1r/p1pp1ppp/2p2n2/8/4P3/8/PPP2PPP/RNBQKB1R","m":"b7c6"},{"f":"r1bqkb1r/p1pp1ppp/2p2n2/4P3/8/8/PPP2PPP/RNBQKB1R","m":"e4e5"},{"f":"r1b1kb1r/p1ppqppp/2p2n2/4P3/8/8/PPP2PPP/RNBQKB1R","m":"d8e7"},{"f":"r1b1kb1r/p1ppqppp/2p2n2/4P3/8/8/PPP1QPPP/RNB1KB1R","m":"d1e2"},{"f":"r1b1kb1r/p1ppqppp/2p5/3nP3/8/8/PPP1QPPP/RNB1KB1R","m":"f6d5"},{"f":"r1b1kb1r/p1ppqppp/2p5/3nP3/2P5/8/PP2QPPP/RNB1KB1R","m":"c2c4"},{"f":"r3kb1r/p1ppqppp/b1p5/3nP3/2P5/8/PP2QPPP/RNB1KB1R","m":"c8a6"},{"f":"r3kb1r/p1ppqppp/b1p5/3nP3/2P5/1P6/P3QPPP/RNB1KB1R","m":"b2b3"},{"f":"r3kb1r/p1ppqp1p/b1p5/3nP1p1/2P5/1P6/P3QPPP/RNB1KB1R","m":"g7g5"},{"f":"r3kb1r/p1ppqp1p/b1p5/3nP1p1/2P5/1P6/PB2QPPP/RN2KB1R","m":"c1b2"},{"f":"r3k2r/p1ppqpbp/b1p5/3nP1p1/2P5/1P6/PB2QPPP/RN2KB1R","m":"f8g7"}]},{"side":"w","kind":"open","name":"Catalan","sans":["d4","Nf6","c4","e6","g3","d5","Bg2","Be7","Nf3","O-O","O-O","dxc4","Qc2","a6","Qxc4","b5","Qc2","Bb7","Bd2","Nc6"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"g8f6"},{"f":"rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR","m":"c2c4"},{"f":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/8/PP2PPPP/RNBQKBNR","m":"e7e6"},{"f":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/6P1/PP2PP1P/RNBQKBNR","m":"g2g3"},{"f":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/6P1/PP2PP1P/RNBQKBNR","m":"d7d5"},{"f":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/6P1/PP2PPBP/RNBQK1NR","m":"f1g2"},{"f":"rnbqk2r/ppp1bppp/4pn2/3p4/2PP4/6P1/PP2PPBP/RNBQK1NR","m":"f8e7"},{"f":"rnbqk2r/ppp1bppp/4pn2/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R","m":"g1f3"},{"f":"rnbq1rk1/ppp1bppp/4pn2/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R","m":"e8g8"},{"f":"rnbq1rk1/ppp1bppp/4pn2/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1","m":"e1g1"},{"f":"rnbq1rk1/ppp1bppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQ1RK1","m":"d5c4"},{"f":"rnbq1rk1/ppp1bppp/4pn2/8/2pP4/5NP1/PPQ1PPBP/RNB2RK1","m":"d1c2"},{"f":"rnbq1rk1/1pp1bppp/p3pn2/8/2pP4/5NP1/PPQ1PPBP/RNB2RK1","m":"a7a6"},{"f":"rnbq1rk1/1pp1bppp/p3pn2/8/2QP4/5NP1/PP2PPBP/RNB2RK1","m":"c2c4"},{"f":"rnbq1rk1/2p1bppp/p3pn2/1p6/2QP4/5NP1/PP2PPBP/RNB2RK1","m":"b7b5"},{"f":"rnbq1rk1/2p1bppp/p3pn2/1p6/3P4/5NP1/PPQ1PPBP/RNB2RK1","m":"c4c2"},{"f":"rn1q1rk1/1bp1bppp/p3pn2/1p6/3P4/5NP1/PPQ1PPBP/RNB2RK1","m":"c8b7"},{"f":"rn1q1rk1/1bp1bppp/p3pn2/1p6/3P4/5NP1/PPQBPPBP/RN3RK1","m":"c1d2"},{"f":"r2q1rk1/1bp1bppp/p1n1pn2/1p6/3P4/5NP1/PPQBPPBP/RN3RK1","m":"b8c6"}]},{"side":"w","kind":"open","name":"English (Four Knights, g3)","sans":["c4","e5","Nc3","Nf6","Nf3","Nc6","g3","d5","cxd5","Nxd5","Bg2","Nb6","O-O","Be7","a3","O-O","b4","Be6","Rb1"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/2P5/8/PP1PPPPP/RNBQKBNR","m":"c2c4"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/2P5/8/PP1PPPPP/RNBQKBNR","m":"e7e5"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/2P5/2N5/PP1PPPPP/R1BQKBNR","m":"b1c3"},{"f":"rnbqkb1r/pppp1ppp/5n2/4p3/2P5/2N5/PP1PPPPP/R1BQKBNR","m":"g8f6"},{"f":"rnbqkb1r/pppp1ppp/5n2/4p3/2P5/2N2N2/PP1PPPPP/R1BQKB1R","m":"g1f3"},{"f":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2P5/2N2N2/PP1PPPPP/R1BQKB1R","m":"b8c6"},{"f":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2P5/2N2NP1/PP1PPP1P/R1BQKB1R","m":"g2g3"},{"f":"r1bqkb1r/ppp2ppp/2n2n2/3pp3/2P5/2N2NP1/PP1PPP1P/R1BQKB1R","m":"d7d5"},{"f":"r1bqkb1r/ppp2ppp/2n2n2/3Pp3/8/2N2NP1/PP1PPP1P/R1BQKB1R","m":"c4d5"},{"f":"r1bqkb1r/ppp2ppp/2n5/3np3/8/2N2NP1/PP1PPP1P/R1BQKB1R","m":"f6d5"},{"f":"r1bqkb1r/ppp2ppp/2n5/3np3/8/2N2NP1/PP1PPPBP/R1BQK2R","m":"f1g2"},{"f":"r1bqkb1r/ppp2ppp/1nn5/4p3/8/2N2NP1/PP1PPPBP/R1BQK2R","m":"d5b6"},{"f":"r1bqkb1r/ppp2ppp/1nn5/4p3/8/2N2NP1/PP1PPPBP/R1BQ1RK1","m":"e1g1"},{"f":"r1bqk2r/ppp1bppp/1nn5/4p3/8/2N2NP1/PP1PPPBP/R1BQ1RK1","m":"f8e7"},{"f":"r1bqk2r/ppp1bppp/1nn5/4p3/8/P1N2NP1/1P1PPPBP/R1BQ1RK1","m":"a2a3"},{"f":"r1bq1rk1/ppp1bppp/1nn5/4p3/8/P1N2NP1/1P1PPPBP/R1BQ1RK1","m":"e8g8"},{"f":"r1bq1rk1/ppp1bppp/1nn5/4p3/1P6/P1N2NP1/3PPPBP/R1BQ1RK1","m":"b2b4"},{"f":"r2q1rk1/ppp1bppp/1nn1b3/4p3/1P6/P1N2NP1/3PPPBP/R1BQ1RK1","m":"c8e6"},{"f":"r2q1rk1/ppp1bppp/1nn1b3/4p3/1P6/P1N2NP1/3PPPBP/1RBQ1RK1","m":"a1b1"}]},{"side":"w","kind":"open","name":"R\u00e9ti Opening","sans":["Nf3","d5","c4","e6","g3","Nf6","Bg2","Be7","O-O","O-O","b3","c5","Bb2","Nc6","e3","b6","Nc3","Bb7","cxd5","exd5"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/8/5N2/PPPPPPPP/RNBQKB1R","m":"g1f3"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/8/5N2/PPPPPPPP/RNBQKB1R","m":"d7d5"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/2P5/5N2/PP1PPPPP/RNBQKB1R","m":"c2c4"},{"f":"rnbqkbnr/ppp2ppp/4p3/3p4/2P5/5N2/PP1PPPPP/RNBQKB1R","m":"e7e6"},{"f":"rnbqkbnr/ppp2ppp/4p3/3p4/2P5/5NP1/PP1PPP1P/RNBQKB1R","m":"g2g3"},{"f":"rnbqkb1r/ppp2ppp/4pn2/3p4/2P5/5NP1/PP1PPP1P/RNBQKB1R","m":"g8f6"},{"f":"rnbqkb1r/ppp2ppp/4pn2/3p4/2P5/5NP1/PP1PPPBP/RNBQK2R","m":"f1g2"},{"f":"rnbqk2r/ppp1bppp/4pn2/3p4/2P5/5NP1/PP1PPPBP/RNBQK2R","m":"f8e7"},{"f":"rnbqk2r/ppp1bppp/4pn2/3p4/2P5/5NP1/PP1PPPBP/RNBQ1RK1","m":"e1g1"},{"f":"rnbq1rk1/ppp1bppp/4pn2/3p4/2P5/5NP1/PP1PPPBP/RNBQ1RK1","m":"e8g8"},{"f":"rnbq1rk1/ppp1bppp/4pn2/3p4/2P5/1P3NP1/P2PPPBP/RNBQ1RK1","m":"b2b3"},{"f":"rnbq1rk1/pp2bppp/4pn2/2pp4/2P5/1P3NP1/P2PPPBP/RNBQ1RK1","m":"c7c5"},{"f":"rnbq1rk1/pp2bppp/4pn2/2pp4/2P5/1P3NP1/PB1PPPBP/RN1Q1RK1","m":"c1b2"},{"f":"r1bq1rk1/pp2bppp/2n1pn2/2pp4/2P5/1P3NP1/PB1PPPBP/RN1Q1RK1","m":"b8c6"},{"f":"r1bq1rk1/pp2bppp/2n1pn2/2pp4/2P5/1P2PNP1/PB1P1PBP/RN1Q1RK1","m":"e2e3"},{"f":"r1bq1rk1/p3bppp/1pn1pn2/2pp4/2P5/1P2PNP1/PB1P1PBP/RN1Q1RK1","m":"b7b6"},{"f":"r1bq1rk1/p3bppp/1pn1pn2/2pp4/2P5/1PN1PNP1/PB1P1PBP/R2Q1RK1","m":"b1c3"},{"f":"r2q1rk1/pb2bppp/1pn1pn2/2pp4/2P5/1PN1PNP1/PB1P1PBP/R2Q1RK1","m":"c8b7"},{"f":"r2q1rk1/pb2bppp/1pn1pn2/2pP4/8/1PN1PNP1/PB1P1PBP/R2Q1RK1","m":"c4d5"},{"f":"r2q1rk1/pb2bppp/1pn2n2/2pp4/8/1PN1PNP1/PB1P1PBP/R2Q1RK1","m":"e6d5"}]},{"side":"w","kind":"open","name":"Trompowsky Attack","sans":["d4","Nf6","Bg5","Ne4","Bf4","c5","f3","Qa5+","c3","Nf6","d5","Qb6","Qc1","e6","e4","exd5","e5","Nh5"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"g8f6"},{"f":"rnbqkb1r/pppppppp/5n2/6B1/3P4/8/PPP1PPPP/RN1QKBNR","m":"c1g5"},{"f":"rnbqkb1r/pppppppp/8/6B1/3Pn3/8/PPP1PPPP/RN1QKBNR","m":"f6e4"},{"f":"rnbqkb1r/pppppppp/8/8/3PnB2/8/PPP1PPPP/RN1QKBNR","m":"g5f4"},{"f":"rnbqkb1r/pp1ppppp/8/2p5/3PnB2/8/PPP1PPPP/RN1QKBNR","m":"c7c5"},{"f":"rnbqkb1r/pp1ppppp/8/2p5/3PnB2/5P2/PPP1P1PP/RN1QKBNR","m":"f2f3"},{"f":"rnb1kb1r/pp1ppppp/8/q1p5/3PnB2/5P2/PPP1P1PP/RN1QKBNR","m":"d8a5"},{"f":"rnb1kb1r/pp1ppppp/8/q1p5/3PnB2/2P2P2/PP2P1PP/RN1QKBNR","m":"c2c3"},{"f":"rnb1kb1r/pp1ppppp/5n2/q1p5/3P1B2/2P2P2/PP2P1PP/RN1QKBNR","m":"e4f6"},{"f":"rnb1kb1r/pp1ppppp/5n2/q1pP4/5B2/2P2P2/PP2P1PP/RN1QKBNR","m":"d4d5"},{"f":"rnb1kb1r/pp1ppppp/1q3n2/2pP4/5B2/2P2P2/PP2P1PP/RN1QKBNR","m":"a5b6"},{"f":"rnb1kb1r/pp1ppppp/1q3n2/2pP4/5B2/2P2P2/PP2P1PP/RNQ1KBNR","m":"d1c1"},{"f":"rnb1kb1r/pp1p1ppp/1q2pn2/2pP4/5B2/2P2P2/PP2P1PP/RNQ1KBNR","m":"e7e6"},{"f":"rnb1kb1r/pp1p1ppp/1q2pn2/2pP4/4PB2/2P2P2/PP4PP/RNQ1KBNR","m":"e2e4"},{"f":"rnb1kb1r/pp1p1ppp/1q3n2/2pp4/4PB2/2P2P2/PP4PP/RNQ1KBNR","m":"e6d5"},{"f":"rnb1kb1r/pp1p1ppp/1q3n2/2ppP3/5B2/2P2P2/PP4PP/RNQ1KBNR","m":"e4e5"},{"f":"rnb1kb1r/pp1p1ppp/1q6/2ppP2n/5B2/2P2P2/PP4PP/RNQ1KBNR","m":"f6h5"}]},{"side":"w","kind":"open","name":"Torre Attack","sans":["d4","Nf6","Nf3","e6","Bg5","d5","e3","Nbd7","Nbd2","Be7","c3","O-O","Bd3","c5","O-O","b6","Qe2","Bb7","Rad1"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"g8f6"},{"f":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R","m":"g1f3"},{"f":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/5N2/PPP1PPPP/RNBQKB1R","m":"e7e6"},{"f":"rnbqkb1r/pppp1ppp/4pn2/6B1/3P4/5N2/PPP1PPPP/RN1QKB1R","m":"c1g5"},{"f":"rnbqkb1r/ppp2ppp/4pn2/3p2B1/3P4/5N2/PPP1PPPP/RN1QKB1R","m":"d7d5"},{"f":"rnbqkb1r/ppp2ppp/4pn2/3p2B1/3P4/4PN2/PPP2PPP/RN1QKB1R","m":"e2e3"},{"f":"r1bqkb1r/pppn1ppp/4pn2/3p2B1/3P4/4PN2/PPP2PPP/RN1QKB1R","m":"b8d7"},{"f":"r1bqkb1r/pppn1ppp/4pn2/3p2B1/3P4/4PN2/PPPN1PPP/R2QKB1R","m":"b1d2"},{"f":"r1bqk2r/pppnbppp/4pn2/3p2B1/3P4/4PN2/PPPN1PPP/R2QKB1R","m":"f8e7"},{"f":"r1bqk2r/pppnbppp/4pn2/3p2B1/3P4/2P1PN2/PP1N1PPP/R2QKB1R","m":"c2c3"},{"f":"r1bq1rk1/pppnbppp/4pn2/3p2B1/3P4/2P1PN2/PP1N1PPP/R2QKB1R","m":"e8g8"},{"f":"r1bq1rk1/pppnbppp/4pn2/3p2B1/3P4/2PBPN2/PP1N1PPP/R2QK2R","m":"f1d3"},{"f":"r1bq1rk1/pp1nbppp/4pn2/2pp2B1/3P4/2PBPN2/PP1N1PPP/R2QK2R","m":"c7c5"},{"f":"r1bq1rk1/pp1nbppp/4pn2/2pp2B1/3P4/2PBPN2/PP1N1PPP/R2Q1RK1","m":"e1g1"},{"f":"r1bq1rk1/p2nbppp/1p2pn2/2pp2B1/3P4/2PBPN2/PP1N1PPP/R2Q1RK1","m":"b7b6"},{"f":"r1bq1rk1/p2nbppp/1p2pn2/2pp2B1/3P4/2PBPN2/PP1NQPPP/R4RK1","m":"d1e2"},{"f":"r2q1rk1/pb1nbppp/1p2pn2/2pp2B1/3P4/2PBPN2/PP1NQPPP/R4RK1","m":"c8b7"},{"f":"r2q1rk1/pb1nbppp/1p2pn2/2pp2B1/3P4/2PBPN2/PP1NQPPP/3R1RK1","m":"a1d1"}]},{"side":"w","kind":"open","name":"Colle-Zukertort","sans":["d4","d5","Nf3","Nf6","e3","e6","Bd3","c5","b3","Nc6","O-O","Bd6","Bb2","O-O","Nbd2","b6","dxc5","Bxc5","c4","Bb7"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR","m":"d7d5"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R","m":"g1f3"},{"f":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R","m":"g8f6"},{"f":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R","m":"e2e3"},{"f":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R","m":"e7e6"},{"f":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/3BPN2/PPP2PPP/RNBQK2R","m":"f1d3"},{"f":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P4/3BPN2/PPP2PPP/RNBQK2R","m":"c7c5"},{"f":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P4/1P1BPN2/P1P2PPP/RNBQK2R","m":"b2b3"},{"f":"r1bqkb1r/pp3ppp/2n1pn2/2pp4/3P4/1P1BPN2/P1P2PPP/RNBQK2R","m":"b8c6"},{"f":"r1bqkb1r/pp3ppp/2n1pn2/2pp4/3P4/1P1BPN2/P1P2PPP/RNBQ1RK1","m":"e1g1"},{"f":"r1bqk2r/pp3ppp/2nbpn2/2pp4/3P4/1P1BPN2/P1P2PPP/RNBQ1RK1","m":"f8d6"},{"f":"r1bqk2r/pp3ppp/2nbpn2/2pp4/3P4/1P1BPN2/PBP2PPP/RN1Q1RK1","m":"c1b2"},{"f":"r1bq1rk1/pp3ppp/2nbpn2/2pp4/3P4/1P1BPN2/PBP2PPP/RN1Q1RK1","m":"e8g8"},{"f":"r1bq1rk1/pp3ppp/2nbpn2/2pp4/3P4/1P1BPN2/PBPN1PPP/R2Q1RK1","m":"b1d2"},{"f":"r1bq1rk1/p4ppp/1pnbpn2/2pp4/3P4/1P1BPN2/PBPN1PPP/R2Q1RK1","m":"b7b6"},{"f":"r1bq1rk1/p4ppp/1pnbpn2/2Pp4/8/1P1BPN2/PBPN1PPP/R2Q1RK1","m":"d4c5"},{"f":"r1bq1rk1/p4ppp/1pn1pn2/2bp4/8/1P1BPN2/PBPN1PPP/R2Q1RK1","m":"d6c5"},{"f":"r1bq1rk1/p4ppp/1pn1pn2/2bp4/2P5/1P1BPN2/PB1N1PPP/R2Q1RK1","m":"c2c4"},{"f":"r2q1rk1/pb3ppp/1pn1pn2/2bp4/2P5/1P1BPN2/PB1N1PPP/R2Q1RK1","m":"c8b7"}]},{"side":"w","kind":"open","name":"King's Indian Attack","sans":["Nf3","d5","g3","Nf6","Bg2","c6","O-O","Bg4","d3","Nbd7","Nbd2","e5","e4","Bd6","exd5","cxd5","Re1"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/8/5N2/PPPPPPPP/RNBQKB1R","m":"g1f3"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/8/5N2/PPPPPPPP/RNBQKB1R","m":"d7d5"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/8/5NP1/PPPPPP1P/RNBQKB1R","m":"g2g3"},{"f":"rnbqkb1r/ppp1pppp/5n2/3p4/8/5NP1/PPPPPP1P/RNBQKB1R","m":"g8f6"},{"f":"rnbqkb1r/ppp1pppp/5n2/3p4/8/5NP1/PPPPPPBP/RNBQK2R","m":"f1g2"},{"f":"rnbqkb1r/pp2pppp/2p2n2/3p4/8/5NP1/PPPPPPBP/RNBQK2R","m":"c7c6"},{"f":"rnbqkb1r/pp2pppp/2p2n2/3p4/8/5NP1/PPPPPPBP/RNBQ1RK1","m":"e1g1"},{"f":"rn1qkb1r/pp2pppp/2p2n2/3p4/6b1/5NP1/PPPPPPBP/RNBQ1RK1","m":"c8g4"},{"f":"rn1qkb1r/pp2pppp/2p2n2/3p4/6b1/3P1NP1/PPP1PPBP/RNBQ1RK1","m":"d2d3"},{"f":"r2qkb1r/pp1npppp/2p2n2/3p4/6b1/3P1NP1/PPP1PPBP/RNBQ1RK1","m":"b8d7"},{"f":"r2qkb1r/pp1npppp/2p2n2/3p4/6b1/3P1NP1/PPPNPPBP/R1BQ1RK1","m":"b1d2"},{"f":"r2qkb1r/pp1n1ppp/2p2n2/3pp3/6b1/3P1NP1/PPPNPPBP/R1BQ1RK1","m":"e7e5"},{"f":"r2qkb1r/pp1n1ppp/2p2n2/3pp3/4P1b1/3P1NP1/PPPN1PBP/R1BQ1RK1","m":"e2e4"},{"f":"r2qk2r/pp1n1ppp/2pb1n2/3pp3/4P1b1/3P1NP1/PPPN1PBP/R1BQ1RK1","m":"f8d6"},{"f":"r2qk2r/pp1n1ppp/2pb1n2/3Pp3/6b1/3P1NP1/PPPN1PBP/R1BQ1RK1","m":"e4d5"},{"f":"r2qk2r/pp1n1ppp/3b1n2/3pp3/6b1/3P1NP1/PPPN1PBP/R1BQ1RK1","m":"c6d5"},{"f":"r2qk2r/pp1n1ppp/3b1n2/3pp3/6b1/3P1NP1/PPPN1PBP/R1BQR1K1","m":"f1e1"}]},{"side":"w","kind":"open","name":"Alapin Sicilian","sans":["e4","c5","c3","Nf6","e5","Nd5","d4","cxd4","Nf3","Nc6","cxd4","d6","Bc4","Nb6","Bb3","dxe5","Nxe5","Nxe5","dxe5","Qxd1+","Kxd1"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR","m":"c7c5"},{"f":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR","m":"c2c3"},{"f":"rnbqkb1r/pp1ppppp/5n2/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR","m":"g8f6"},{"f":"rnbqkb1r/pp1ppppp/5n2/2p1P3/8/2P5/PP1P1PPP/RNBQKBNR","m":"e4e5"},{"f":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR","m":"f6d5"},{"f":"rnbqkb1r/pp1ppppp/8/2pnP3/3P4/2P5/PP3PPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR","m":"c5d4"},{"f":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R","m":"g1f3"},{"f":"r1bqkb1r/pp1ppppp/2n5/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R","m":"b8c6"},{"f":"r1bqkb1r/pp1ppppp/2n5/3nP3/3P4/5N2/PP3PPP/RNBQKB1R","m":"c3d4"},{"f":"r1bqkb1r/pp2pppp/2np4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R","m":"d7d6"},{"f":"r1bqkb1r/pp2pppp/2np4/3nP3/2BP4/5N2/PP3PPP/RNBQK2R","m":"f1c4"},{"f":"r1bqkb1r/pp2pppp/1nnp4/4P3/2BP4/5N2/PP3PPP/RNBQK2R","m":"d5b6"},{"f":"r1bqkb1r/pp2pppp/1nnp4/4P3/3P4/1B3N2/PP3PPP/RNBQK2R","m":"c4b3"},{"f":"r1bqkb1r/pp2pppp/1nn5/4p3/3P4/1B3N2/PP3PPP/RNBQK2R","m":"d6e5"},{"f":"r1bqkb1r/pp2pppp/1nn5/4N3/3P4/1B6/PP3PPP/RNBQK2R","m":"f3e5"},{"f":"r1bqkb1r/pp2pppp/1n6/4n3/3P4/1B6/PP3PPP/RNBQK2R","m":"c6e5"},{"f":"r1bqkb1r/pp2pppp/1n6/4P3/8/1B6/PP3PPP/RNBQK2R","m":"d4e5"},{"f":"r1b1kb1r/pp2pppp/1n6/4P3/8/1B6/PP3PPP/RNBqK2R","m":"d8d1"},{"f":"r1b1kb1r/pp2pppp/1n6/4P3/8/1B6/PP3PPP/RNBK3R","m":"e1d1"}]},{"side":"w","kind":"open","name":"Grand Prix Attack","sans":["e4","c5","Nc3","Nc6","f4","g6","Nf3","Bg7","Bc4","e6","f5","Nge7","d3","d5","exd5","exd5","Bb3","O-O","O-O"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR","m":"c7c5"},{"f":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR","m":"b1c3"},{"f":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR","m":"b8c6"},{"f":"r1bqkbnr/pp1ppppp/2n5/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR","m":"f2f4"},{"f":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR","m":"g7g6"},{"f":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R","m":"g1f3"},{"f":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R","m":"f8g7"},{"f":"r1bqk1nr/pp1pppbp/2n3p1/2p5/2B1PP2/2N2N2/PPPP2PP/R1BQK2R","m":"f1c4"},{"f":"r1bqk1nr/pp1p1pbp/2n1p1p1/2p5/2B1PP2/2N2N2/PPPP2PP/R1BQK2R","m":"e7e6"},{"f":"r1bqk1nr/pp1p1pbp/2n1p1p1/2p2P2/2B1P3/2N2N2/PPPP2PP/R1BQK2R","m":"f4f5"},{"f":"r1bqk2r/pp1pnpbp/2n1p1p1/2p2P2/2B1P3/2N2N2/PPPP2PP/R1BQK2R","m":"g8e7"},{"f":"r1bqk2r/pp1pnpbp/2n1p1p1/2p2P2/2B1P3/2NP1N2/PPP3PP/R1BQK2R","m":"d2d3"},{"f":"r1bqk2r/pp2npbp/2n1p1p1/2pp1P2/2B1P3/2NP1N2/PPP3PP/R1BQK2R","m":"d7d5"},{"f":"r1bqk2r/pp2npbp/2n1p1p1/2pP1P2/2B5/2NP1N2/PPP3PP/R1BQK2R","m":"e4d5"},{"f":"r1bqk2r/pp2npbp/2n3p1/2pp1P2/2B5/2NP1N2/PPP3PP/R1BQK2R","m":"e6d5"},{"f":"r1bqk2r/pp2npbp/2n3p1/2pp1P2/8/1BNP1N2/PPP3PP/R1BQK2R","m":"c4b3"},{"f":"r1bq1rk1/pp2npbp/2n3p1/2pp1P2/8/1BNP1N2/PPP3PP/R1BQK2R","m":"e8g8"},{"f":"r1bq1rk1/pp2npbp/2n3p1/2pp1P2/8/1BNP1N2/PPP3PP/R1BQ1RK1","m":"e1g1"}]},{"side":"w","kind":"open","name":"Closed Sicilian","sans":["e4","c5","Nc3","Nc6","g3","g6","Bg2","Bg7","d3","d6","Be3","Nf6","Qd2","O-O","Nge2","Rb8","O-O","b5","Nd1"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR","m":"c7c5"},{"f":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR","m":"b1c3"},{"f":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR","m":"b8c6"},{"f":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR","m":"g2g3"},{"f":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR","m":"g7g6"},{"f":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR","m":"f1g2"},{"f":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR","m":"f8g7"},{"f":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2NP2P1/PPP2PBP/R1BQK1NR","m":"d2d3"},{"f":"r1bqk1nr/pp2ppbp/2np2p1/2p5/4P3/2NP2P1/PPP2PBP/R1BQK1NR","m":"d7d6"},{"f":"r1bqk1nr/pp2ppbp/2np2p1/2p5/4P3/2NPB1P1/PPP2PBP/R2QK1NR","m":"c1e3"},{"f":"r1bqk2r/pp2ppbp/2np1np1/2p5/4P3/2NPB1P1/PPP2PBP/R2QK1NR","m":"g8f6"},{"f":"r1bqk2r/pp2ppbp/2np1np1/2p5/4P3/2NPB1P1/PPPQ1PBP/R3K1NR","m":"d1d2"},{"f":"r1bq1rk1/pp2ppbp/2np1np1/2p5/4P3/2NPB1P1/PPPQ1PBP/R3K1NR","m":"e8g8"},{"f":"r1bq1rk1/pp2ppbp/2np1np1/2p5/4P3/2NPB1P1/PPPQNPBP/R3K2R","m":"g1e2"},{"f":"1rbq1rk1/pp2ppbp/2np1np1/2p5/4P3/2NPB1P1/PPPQNPBP/R3K2R","m":"a8b8"},{"f":"1rbq1rk1/pp2ppbp/2np1np1/2p5/4P3/2NPB1P1/PPPQNPBP/R4RK1","m":"e1g1"},{"f":"1rbq1rk1/p3ppbp/2np1np1/1pp5/4P3/2NPB1P1/PPPQNPBP/R4RK1","m":"b7b5"},{"f":"1rbq1rk1/p3ppbp/2np1np1/1pp5/4P3/3PB1P1/PPPQNPBP/R2N1RK1","m":"c3d1"}]},{"side":"w","kind":"open","name":"Nimzo-Larsen Attack","sans":["b3","e5","Bb2","Nc6","e3","d5","Bb5","Bd6","f4","Qh4+","g3","Qe7","Bxc6+","bxc6","Nf3","Nf6"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/8/1P6/P1PPPPPP/RNBQKBNR","m":"b2b3"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/8/1P6/P1PPPPPP/RNBQKBNR","m":"e7e5"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/8/1P6/PBPPPPPP/RN1QKBNR","m":"c1b2"},{"f":"r1bqkbnr/pppp1ppp/2n5/4p3/8/1P6/PBPPPPPP/RN1QKBNR","m":"b8c6"},{"f":"r1bqkbnr/pppp1ppp/2n5/4p3/8/1P2P3/PBPP1PPP/RN1QKBNR","m":"e2e3"},{"f":"r1bqkbnr/ppp2ppp/2n5/3pp3/8/1P2P3/PBPP1PPP/RN1QKBNR","m":"d7d5"},{"f":"r1bqkbnr/ppp2ppp/2n5/1B1pp3/8/1P2P3/PBPP1PPP/RN1QK1NR","m":"f1b5"},{"f":"r1bqk1nr/ppp2ppp/2nb4/1B1pp3/8/1P2P3/PBPP1PPP/RN1QK1NR","m":"f8d6"},{"f":"r1bqk1nr/ppp2ppp/2nb4/1B1pp3/5P2/1P2P3/PBPP2PP/RN1QK1NR","m":"f2f4"},{"f":"r1b1k1nr/ppp2ppp/2nb4/1B1pp3/5P1q/1P2P3/PBPP2PP/RN1QK1NR","m":"d8h4"},{"f":"r1b1k1nr/ppp2ppp/2nb4/1B1pp3/5P1q/1P2P1P1/PBPP3P/RN1QK1NR","m":"g2g3"},{"f":"r1b1k1nr/ppp1qppp/2nb4/1B1pp3/5P2/1P2P1P1/PBPP3P/RN1QK1NR","m":"h4e7"},{"f":"r1b1k1nr/ppp1qppp/2Bb4/3pp3/5P2/1P2P1P1/PBPP3P/RN1QK1NR","m":"b5c6"},{"f":"r1b1k1nr/p1p1qppp/2pb4/3pp3/5P2/1P2P1P1/PBPP3P/RN1QK1NR","m":"b7c6"},{"f":"r1b1k1nr/p1p1qppp/2pb4/3pp3/5P2/1P2PNP1/PBPP3P/RN1QK2R","m":"g1f3"},{"f":"r1b1k2r/p1p1qppp/2pb1n2/3pp3/5P2/1P2PNP1/PBPP3P/RN1QK2R","m":"g8f6"}]},{"side":"w","kind":"open","name":"Bird Opening","sans":["f4","d5","Nf3","Nf6","e3","g6","b3","Bg7","Bb2","O-O","Be2","c5","O-O","Nc6","Ne5","Qc7"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/5P2/8/PPPPP1PP/RNBQKBNR","m":"f2f4"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/5P2/8/PPPPP1PP/RNBQKBNR","m":"d7d5"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/5P2/5N2/PPPPP1PP/RNBQKB1R","m":"g1f3"},{"f":"rnbqkb1r/ppp1pppp/5n2/3p4/5P2/5N2/PPPPP1PP/RNBQKB1R","m":"g8f6"},{"f":"rnbqkb1r/ppp1pppp/5n2/3p4/5P2/4PN2/PPPP2PP/RNBQKB1R","m":"e2e3"},{"f":"rnbqkb1r/ppp1pp1p/5np1/3p4/5P2/4PN2/PPPP2PP/RNBQKB1R","m":"g7g6"},{"f":"rnbqkb1r/ppp1pp1p/5np1/3p4/5P2/1P2PN2/P1PP2PP/RNBQKB1R","m":"b2b3"},{"f":"rnbqk2r/ppp1ppbp/5np1/3p4/5P2/1P2PN2/P1PP2PP/RNBQKB1R","m":"f8g7"},{"f":"rnbqk2r/ppp1ppbp/5np1/3p4/5P2/1P2PN2/PBPP2PP/RN1QKB1R","m":"c1b2"},{"f":"rnbq1rk1/ppp1ppbp/5np1/3p4/5P2/1P2PN2/PBPP2PP/RN1QKB1R","m":"e8g8"},{"f":"rnbq1rk1/ppp1ppbp/5np1/3p4/5P2/1P2PN2/PBPPB1PP/RN1QK2R","m":"f1e2"},{"f":"rnbq1rk1/pp2ppbp/5np1/2pp4/5P2/1P2PN2/PBPPB1PP/RN1QK2R","m":"c7c5"},{"f":"rnbq1rk1/pp2ppbp/5np1/2pp4/5P2/1P2PN2/PBPPB1PP/RN1Q1RK1","m":"e1g1"},{"f":"r1bq1rk1/pp2ppbp/2n2np1/2pp4/5P2/1P2PN2/PBPPB1PP/RN1Q1RK1","m":"b8c6"},{"f":"r1bq1rk1/pp2ppbp/2n2np1/2ppN3/5P2/1P2P3/PBPPB1PP/RN1Q1RK1","m":"f3e5"},{"f":"r1b2rk1/ppq1ppbp/2n2np1/2ppN3/5P2/1P2P3/PBPPB1PP/RN1Q1RK1","m":"d8c7"}]},{"side":"b","kind":"open","name":"French Defense (Classical)","sans":["e4","e6","d4","d5","Nc3","Nf6","Bg5","Be7","e5","Nfd7","Bxe7","Qxe7","f4","O-O","Nf3","c5","Qd2","Nc6","O-O-O","a6"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e7e6"},{"f":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR","m":"d7d5"},{"f":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR","m":"b1c3"},{"f":"rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR","m":"g8f6"},{"f":"rnbqkb1r/ppp2ppp/4pn2/3p2B1/3PP3/2N5/PPP2PPP/R2QKBNR","m":"c1g5"},{"f":"rnbqk2r/ppp1bppp/4pn2/3p2B1/3PP3/2N5/PPP2PPP/R2QKBNR","m":"f8e7"},{"f":"rnbqk2r/ppp1bppp/4pn2/3pP1B1/3P4/2N5/PPP2PPP/R2QKBNR","m":"e4e5"},{"f":"rnbqk2r/pppnbppp/4p3/3pP1B1/3P4/2N5/PPP2PPP/R2QKBNR","m":"f6d7"},{"f":"rnbqk2r/pppnBppp/4p3/3pP3/3P4/2N5/PPP2PPP/R2QKBNR","m":"g5e7"},{"f":"rnb1k2r/pppnqppp/4p3/3pP3/3P4/2N5/PPP2PPP/R2QKBNR","m":"d8e7"},{"f":"rnb1k2r/pppnqppp/4p3/3pP3/3P1P2/2N5/PPP3PP/R2QKBNR","m":"f2f4"},{"f":"rnb2rk1/pppnqppp/4p3/3pP3/3P1P2/2N5/PPP3PP/R2QKBNR","m":"e8g8"},{"f":"rnb2rk1/pppnqppp/4p3/3pP3/3P1P2/2N2N2/PPP3PP/R2QKB1R","m":"g1f3"},{"f":"rnb2rk1/pp1nqppp/4p3/2ppP3/3P1P2/2N2N2/PPP3PP/R2QKB1R","m":"c7c5"},{"f":"rnb2rk1/pp1nqppp/4p3/2ppP3/3P1P2/2N2N2/PPPQ2PP/R3KB1R","m":"d1d2"},{"f":"r1b2rk1/pp1nqppp/2n1p3/2ppP3/3P1P2/2N2N2/PPPQ2PP/R3KB1R","m":"b8c6"},{"f":"r1b2rk1/pp1nqppp/2n1p3/2ppP3/3P1P2/2N2N2/PPPQ2PP/2KR1B1R","m":"e1c1"},{"f":"r1b2rk1/1p1nqppp/p1n1p3/2ppP3/3P1P2/2N2N2/PPPQ2PP/2KR1B1R","m":"a7a6"}]},{"side":"b","kind":"open","name":"Caro-Kann (Classical)","sans":["e4","c6","d4","d5","Nc3","dxe4","Nxe4","Bf5","Ng3","Bg6","h4","h6","Nf3","Nd7","h5","Bh7","Bd3","Bxd3","Qxd3","e6"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"c7c6"},{"f":"rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR","m":"d7d5"},{"f":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR","m":"b1c3"},{"f":"rnbqkbnr/pp2pppp/2p5/8/3Pp3/2N5/PPP2PPP/R1BQKBNR","m":"d5e4"},{"f":"rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR","m":"c3e4"},{"f":"rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/R1BQKBNR","m":"c8f5"},{"f":"rn1qkbnr/pp2pppp/2p5/5b2/3P4/6N1/PPP2PPP/R1BQKBNR","m":"e4g3"},{"f":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/6N1/PPP2PPP/R1BQKBNR","m":"f5g6"},{"f":"rn1qkbnr/pp2pppp/2p3b1/8/3P3P/6N1/PPP2PP1/R1BQKBNR","m":"h2h4"},{"f":"rn1qkbnr/pp2ppp1/2p3bp/8/3P3P/6N1/PPP2PP1/R1BQKBNR","m":"h7h6"},{"f":"rn1qkbnr/pp2ppp1/2p3bp/8/3P3P/5NN1/PPP2PP1/R1BQKB1R","m":"g1f3"},{"f":"r2qkbnr/pp1nppp1/2p3bp/8/3P3P/5NN1/PPP2PP1/R1BQKB1R","m":"b8d7"},{"f":"r2qkbnr/pp1nppp1/2p3bp/7P/3P4/5NN1/PPP2PP1/R1BQKB1R","m":"h4h5"},{"f":"r2qkbnr/pp1npppb/2p4p/7P/3P4/5NN1/PPP2PP1/R1BQKB1R","m":"g6h7"},{"f":"r2qkbnr/pp1npppb/2p4p/7P/3P4/3B1NN1/PPP2PP1/R1BQK2R","m":"f1d3"},{"f":"r2qkbnr/pp1nppp1/2p4p/7P/3P4/3b1NN1/PPP2PP1/R1BQK2R","m":"h7d3"},{"f":"r2qkbnr/pp1nppp1/2p4p/7P/3P4/3Q1NN1/PPP2PP1/R1B1K2R","m":"d1d3"},{"f":"r2qkbnr/pp1n1pp1/2p1p2p/7P/3P4/3Q1NN1/PPP2PP1/R1B1K2R","m":"e7e6"}]},{"side":"b","kind":"open","name":"King's Indian Defense","sans":["d4","Nf6","c4","g6","Nc3","Bg7","e4","d6","Nf3","O-O","Be2","e5","O-O","Nc6","d5","Ne7","Ne1","Nd7","Be3","f5"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"g8f6"},{"f":"rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR","m":"c2c4"},{"f":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR","m":"g7g6"},{"f":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR","m":"b1c3"},{"f":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR","m":"f8g7"},{"f":"rnbqk2r/ppppppbp/5np1/8/2PPP3/2N5/PP3PPP/R1BQKBNR","m":"e2e4"},{"f":"rnbqk2r/ppp1ppbp/3p1np1/8/2PPP3/2N5/PP3PPP/R1BQKBNR","m":"d7d6"},{"f":"rnbqk2r/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP3PPP/R1BQKB1R","m":"g1f3"},{"f":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP3PPP/R1BQKB1R","m":"e8g8"},{"f":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP2BPPP/R1BQK2R","m":"f1e2"},{"f":"rnbq1rk1/ppp2pbp/3p1np1/4p3/2PPP3/2N2N2/PP2BPPP/R1BQK2R","m":"e7e5"},{"f":"rnbq1rk1/ppp2pbp/3p1np1/4p3/2PPP3/2N2N2/PP2BPPP/R1BQ1RK1","m":"e1g1"},{"f":"r1bq1rk1/ppp2pbp/2np1np1/4p3/2PPP3/2N2N2/PP2BPPP/R1BQ1RK1","m":"b8c6"},{"f":"r1bq1rk1/ppp2pbp/2np1np1/3Pp3/2P1P3/2N2N2/PP2BPPP/R1BQ1RK1","m":"d4d5"},{"f":"r1bq1rk1/ppp1npbp/3p1np1/3Pp3/2P1P3/2N2N2/PP2BPPP/R1BQ1RK1","m":"c6e7"},{"f":"r1bq1rk1/ppp1npbp/3p1np1/3Pp3/2P1P3/2N5/PP2BPPP/R1BQNRK1","m":"f3e1"},{"f":"r1bq1rk1/pppnnpbp/3p2p1/3Pp3/2P1P3/2N5/PP2BPPP/R1BQNRK1","m":"f6d7"},{"f":"r1bq1rk1/pppnnpbp/3p2p1/3Pp3/2P1P3/2N1B3/PP2BPPP/R2QNRK1","m":"c1e3"},{"f":"r1bq1rk1/pppnn1bp/3p2p1/3Ppp2/2P1P3/2N1B3/PP2BPPP/R2QNRK1","m":"f7f5"}]},{"side":"b","kind":"open","name":"Sicilian Najdorf","sans":["e4","c5","Nf3","d6","d4","cxd4","Nxd4","Nf6","Nc3","a6","Be3","e5","Nb3","Be6","f3","Be7","Qd2","O-O","O-O-O","Nbd7"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR","m":"c7c5"},{"f":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"g1f3"},{"f":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"d7d6"},{"f":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R","m":"d2d4"},{"f":"rnbqkbnr/pp2pppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R","m":"c5d4"},{"f":"rnbqkbnr/pp2pppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R","m":"f3d4"},{"f":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R","m":"g8f6"},{"f":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R","m":"b1c3"},{"f":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R","m":"a7a6"},{"f":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R","m":"c1e3"},{"f":"rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N1B3/PPP2PPP/R2QKB1R","m":"e7e5"},{"f":"rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R","m":"d4b3"},{"f":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R","m":"c8e6"},{"f":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1BP2/PPP3PP/R2QKB1R","m":"f2f3"},{"f":"rn1qk2r/1p2bppp/p2pbn2/4p3/4P3/1NN1BP2/PPP3PP/R2QKB1R","m":"f8e7"},{"f":"rn1qk2r/1p2bppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/R3KB1R","m":"d1d2"},{"f":"rn1q1rk1/1p2bppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/R3KB1R","m":"e8g8"},{"f":"rn1q1rk1/1p2bppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/2KR1B1R","m":"e1c1"},{"f":"r2q1rk1/1p1nbppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/2KR1B1R","m":"b8d7"}]},{"side":"b","kind":"open","name":"Scandinavian (Qa5)","sans":["e4","d5","exd5","Qxd5","Nc3","Qa5","d4","Nf6","Nf3","c6","Bc4","Bf5","Bd2","e6","Qe2","Bb4"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR","m":"d7d5"},{"f":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR","m":"e4d5"},{"f":"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR","m":"d8d5"},{"f":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR","m":"b1c3"},{"f":"rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR","m":"d5a5"},{"f":"rnb1kbnr/ppp1pppp/8/q7/3P4/2N5/PPP2PPP/R1BQKBNR","m":"d2d4"},{"f":"rnb1kb1r/ppp1pppp/5n2/q7/3P4/2N5/PPP2PPP/R1BQKBNR","m":"g8f6"},{"f":"rnb1kb1r/ppp1pppp/5n2/q7/3P4/2N2N2/PPP2PPP/R1BQKB1R","m":"g1f3"},{"f":"rnb1kb1r/pp2pppp/2p2n2/q7/3P4/2N2N2/PPP2PPP/R1BQKB1R","m":"c7c6"},{"f":"rnb1kb1r/pp2pppp/2p2n2/q7/2BP4/2N2N2/PPP2PPP/R1BQK2R","m":"f1c4"},{"f":"rn2kb1r/pp2pppp/2p2n2/q4b2/2BP4/2N2N2/PPP2PPP/R1BQK2R","m":"c8f5"},{"f":"rn2kb1r/pp2pppp/2p2n2/q4b2/2BP4/2N2N2/PPPB1PPP/R2QK2R","m":"c1d2"},{"f":"rn2kb1r/pp3ppp/2p1pn2/q4b2/2BP4/2N2N2/PPPB1PPP/R2QK2R","m":"e7e6"},{"f":"rn2kb1r/pp3ppp/2p1pn2/q4b2/2BP4/2N2N2/PPPBQPPP/R3K2R","m":"d1e2"},{"f":"rn2k2r/pp3ppp/2p1pn2/q4b2/1bBP4/2N2N2/PPPBQPPP/R3K2R","m":"f8b4"}]},{"side":"b","kind":"open","name":"Pirc Defense (Classical)","sans":["e4","d6","d4","Nf6","Nc3","g6","Nf3","Bg7","Be2","O-O","O-O","c6","a4","Nbd7","Re1","e5","Bf1","Re8","Bg5"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkbnr/ppp1pppp/3p4/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"d7d6"},{"f":"rnbqkbnr/ppp1pppp/3p4/8/3PP3/8/PPP2PPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/8/PPP2PPP/RNBQKBNR","m":"g8f6"},{"f":"rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/2N5/PPP2PPP/R1BQKBNR","m":"b1c3"},{"f":"rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/2N5/PPP2PPP/R1BQKBNR","m":"g7g6"},{"f":"rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/2N2N2/PPP2PPP/R1BQKB1R","m":"g1f3"},{"f":"rnbqk2r/ppp1ppbp/3p1np1/8/3PP3/2N2N2/PPP2PPP/R1BQKB1R","m":"f8g7"},{"f":"rnbqk2r/ppp1ppbp/3p1np1/8/3PP3/2N2N2/PPP1BPPP/R1BQK2R","m":"f1e2"},{"f":"rnbq1rk1/ppp1ppbp/3p1np1/8/3PP3/2N2N2/PPP1BPPP/R1BQK2R","m":"e8g8"},{"f":"rnbq1rk1/ppp1ppbp/3p1np1/8/3PP3/2N2N2/PPP1BPPP/R1BQ1RK1","m":"e1g1"},{"f":"rnbq1rk1/pp2ppbp/2pp1np1/8/3PP3/2N2N2/PPP1BPPP/R1BQ1RK1","m":"c7c6"},{"f":"rnbq1rk1/pp2ppbp/2pp1np1/8/P2PP3/2N2N2/1PP1BPPP/R1BQ1RK1","m":"a2a4"},{"f":"r1bq1rk1/pp1nppbp/2pp1np1/8/P2PP3/2N2N2/1PP1BPPP/R1BQ1RK1","m":"b8d7"},{"f":"r1bq1rk1/pp1nppbp/2pp1np1/8/P2PP3/2N2N2/1PP1BPPP/R1BQR1K1","m":"f1e1"},{"f":"r1bq1rk1/pp1n1pbp/2pp1np1/4p3/P2PP3/2N2N2/1PP1BPPP/R1BQR1K1","m":"e7e5"},{"f":"r1bq1rk1/pp1n1pbp/2pp1np1/4p3/P2PP3/2N2N2/1PP2PPP/R1BQRBK1","m":"e2f1"},{"f":"r1bqr1k1/pp1n1pbp/2pp1np1/4p3/P2PP3/2N2N2/1PP2PPP/R1BQRBK1","m":"f8e8"},{"f":"r1bqr1k1/pp1n1pbp/2pp1np1/4p1B1/P2PP3/2N2N2/1PP2PPP/R2QRBK1","m":"c1g5"}]},{"side":"b","kind":"open","name":"Sicilian Dragon (Yugoslav)","sans":["e4","c5","Nf3","d6","d4","cxd4","Nxd4","Nf6","Nc3","g6","Be3","Bg7","f3","O-O","Qd2","Nc6","Bc4","Bd7","O-O-O","Rc8","Bb3","Ne5"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR","m":"c7c5"},{"f":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"g1f3"},{"f":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"d7d6"},{"f":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R","m":"d2d4"},{"f":"rnbqkbnr/pp2pppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R","m":"c5d4"},{"f":"rnbqkbnr/pp2pppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R","m":"f3d4"},{"f":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R","m":"g8f6"},{"f":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R","m":"b1c3"},{"f":"rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N5/PPP2PPP/R1BQKB1R","m":"g7g6"},{"f":"rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N1B3/PPP2PPP/R2QKB1R","m":"c1e3"},{"f":"rnbqk2r/pp2ppbp/3p1np1/8/3NP3/2N1B3/PPP2PPP/R2QKB1R","m":"f8g7"},{"f":"rnbqk2r/pp2ppbp/3p1np1/8/3NP3/2N1BP2/PPP3PP/R2QKB1R","m":"f2f3"},{"f":"rnbq1rk1/pp2ppbp/3p1np1/8/3NP3/2N1BP2/PPP3PP/R2QKB1R","m":"e8g8"},{"f":"rnbq1rk1/pp2ppbp/3p1np1/8/3NP3/2N1BP2/PPPQ2PP/R3KB1R","m":"d1d2"},{"f":"r1bq1rk1/pp2ppbp/2np1np1/8/3NP3/2N1BP2/PPPQ2PP/R3KB1R","m":"b8c6"},{"f":"r1bq1rk1/pp2ppbp/2np1np1/8/2BNP3/2N1BP2/PPPQ2PP/R3K2R","m":"f1c4"},{"f":"r2q1rk1/pp1bppbp/2np1np1/8/2BNP3/2N1BP2/PPPQ2PP/R3K2R","m":"c8d7"},{"f":"r2q1rk1/pp1bppbp/2np1np1/8/2BNP3/2N1BP2/PPPQ2PP/2KR3R","m":"e1c1"},{"f":"2rq1rk1/pp1bppbp/2np1np1/8/2BNP3/2N1BP2/PPPQ2PP/2KR3R","m":"a8c8"},{"f":"2rq1rk1/pp1bppbp/2np1np1/8/3NP3/1BN1BP2/PPPQ2PP/2KR3R","m":"c4b3"},{"f":"2rq1rk1/pp1bppbp/3p1np1/4n3/3NP3/1BN1BP2/PPPQ2PP/2KR3R","m":"c6e5"}]},{"side":"b","kind":"open","name":"Sicilian Sveshnikov","sans":["e4","c5","Nf3","Nc6","d4","cxd4","Nxd4","Nf6","Nc3","e5","Ndb5","d6","Bg5","a6","Na3","b5","Nd5","Be7","Bxf6","Bxf6","c3","O-O","Nc2","Bg5"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR","m":"c7c5"},{"f":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"g1f3"},{"f":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"b8c6"},{"f":"r1bqkbnr/pp1ppppp/2n5/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R","m":"d2d4"},{"f":"r1bqkbnr/pp1ppppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R","m":"c5d4"},{"f":"r1bqkbnr/pp1ppppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R","m":"f3d4"},{"f":"r1bqkb1r/pp1ppppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R","m":"g8f6"},{"f":"r1bqkb1r/pp1ppppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R","m":"b1c3"},{"f":"r1bqkb1r/pp1p1ppp/2n2n2/4p3/3NP3/2N5/PPP2PPP/R1BQKB1R","m":"e7e5"},{"f":"r1bqkb1r/pp1p1ppp/2n2n2/1N2p3/4P3/2N5/PPP2PPP/R1BQKB1R","m":"d4b5"},{"f":"r1bqkb1r/pp3ppp/2np1n2/1N2p3/4P3/2N5/PPP2PPP/R1BQKB1R","m":"d7d6"},{"f":"r1bqkb1r/pp3ppp/2np1n2/1N2p1B1/4P3/2N5/PPP2PPP/R2QKB1R","m":"c1g5"},{"f":"r1bqkb1r/1p3ppp/p1np1n2/1N2p1B1/4P3/2N5/PPP2PPP/R2QKB1R","m":"a7a6"},{"f":"r1bqkb1r/1p3ppp/p1np1n2/4p1B1/4P3/N1N5/PPP2PPP/R2QKB1R","m":"b5a3"},{"f":"r1bqkb1r/5ppp/p1np1n2/1p2p1B1/4P3/N1N5/PPP2PPP/R2QKB1R","m":"b7b5"},{"f":"r1bqkb1r/5ppp/p1np1n2/1p1Np1B1/4P3/N7/PPP2PPP/R2QKB1R","m":"c3d5"},{"f":"r1bqk2r/4bppp/p1np1n2/1p1Np1B1/4P3/N7/PPP2PPP/R2QKB1R","m":"f8e7"},{"f":"r1bqk2r/4bppp/p1np1B2/1p1Np3/4P3/N7/PPP2PPP/R2QKB1R","m":"g5f6"},{"f":"r1bqk2r/5ppp/p1np1b2/1p1Np3/4P3/N7/PPP2PPP/R2QKB1R","m":"e7f6"},{"f":"r1bqk2r/5ppp/p1np1b2/1p1Np3/4P3/N1P5/PP3PPP/R2QKB1R","m":"c2c3"},{"f":"r1bq1rk1/5ppp/p1np1b2/1p1Np3/4P3/N1P5/PP3PPP/R2QKB1R","m":"e8g8"},{"f":"r1bq1rk1/5ppp/p1np1b2/1p1Np3/4P3/2P5/PPN2PPP/R2QKB1R","m":"a3c2"},{"f":"r1bq1rk1/5ppp/p1np4/1p1Np1b1/4P3/2P5/PPN2PPP/R2QKB1R","m":"f6g5"}]},{"side":"b","kind":"open","name":"Sicilian Taimanov","sans":["e4","c5","Nf3","e6","d4","cxd4","Nxd4","Nc6","Nc3","Qc7","Be3","a6","Qd2","Nf6","O-O-O","Bb4","f3","Ne5","Nb3","Be7"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR","m":"c7c5"},{"f":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"g1f3"},{"f":"rnbqkbnr/pp1p1ppp/4p3/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"e7e6"},{"f":"rnbqkbnr/pp1p1ppp/4p3/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R","m":"d2d4"},{"f":"rnbqkbnr/pp1p1ppp/4p3/8/3pP3/5N2/PPP2PPP/RNBQKB1R","m":"c5d4"},{"f":"rnbqkbnr/pp1p1ppp/4p3/8/3NP3/8/PPP2PPP/RNBQKB1R","m":"f3d4"},{"f":"r1bqkbnr/pp1p1ppp/2n1p3/8/3NP3/8/PPP2PPP/RNBQKB1R","m":"b8c6"},{"f":"r1bqkbnr/pp1p1ppp/2n1p3/8/3NP3/2N5/PPP2PPP/R1BQKB1R","m":"b1c3"},{"f":"r1b1kbnr/ppqp1ppp/2n1p3/8/3NP3/2N5/PPP2PPP/R1BQKB1R","m":"d8c7"},{"f":"r1b1kbnr/ppqp1ppp/2n1p3/8/3NP3/2N1B3/PPP2PPP/R2QKB1R","m":"c1e3"},{"f":"r1b1kbnr/1pqp1ppp/p1n1p3/8/3NP3/2N1B3/PPP2PPP/R2QKB1R","m":"a7a6"},{"f":"r1b1kbnr/1pqp1ppp/p1n1p3/8/3NP3/2N1B3/PPPQ1PPP/R3KB1R","m":"d1d2"},{"f":"r1b1kb1r/1pqp1ppp/p1n1pn2/8/3NP3/2N1B3/PPPQ1PPP/R3KB1R","m":"g8f6"},{"f":"r1b1kb1r/1pqp1ppp/p1n1pn2/8/3NP3/2N1B3/PPPQ1PPP/2KR1B1R","m":"e1c1"},{"f":"r1b1k2r/1pqp1ppp/p1n1pn2/8/1b1NP3/2N1B3/PPPQ1PPP/2KR1B1R","m":"f8b4"},{"f":"r1b1k2r/1pqp1ppp/p1n1pn2/8/1b1NP3/2N1BP2/PPPQ2PP/2KR1B1R","m":"f2f3"},{"f":"r1b1k2r/1pqp1ppp/p3pn2/4n3/1b1NP3/2N1BP2/PPPQ2PP/2KR1B1R","m":"c6e5"},{"f":"r1b1k2r/1pqp1ppp/p3pn2/4n3/1b2P3/1NN1BP2/PPPQ2PP/2KR1B1R","m":"d4b3"},{"f":"r1b1k2r/1pqpbppp/p3pn2/4n3/4P3/1NN1BP2/PPPQ2PP/2KR1B1R","m":"b4e7"}]},{"side":"b","kind":"open","name":"Sicilian Scheveningen","sans":["e4","c5","Nf3","d6","d4","cxd4","Nxd4","Nf6","Nc3","e6","Be2","a6","O-O","Qc7","f4","Nc6","Be3","Be7","Kh1","O-O"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR","m":"c7c5"},{"f":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"g1f3"},{"f":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"d7d6"},{"f":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R","m":"d2d4"},{"f":"rnbqkbnr/pp2pppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R","m":"c5d4"},{"f":"rnbqkbnr/pp2pppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R","m":"f3d4"},{"f":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R","m":"g8f6"},{"f":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R","m":"b1c3"},{"f":"rnbqkb1r/pp3ppp/3ppn2/8/3NP3/2N5/PPP2PPP/R1BQKB1R","m":"e7e6"},{"f":"rnbqkb1r/pp3ppp/3ppn2/8/3NP3/2N5/PPP1BPPP/R1BQK2R","m":"f1e2"},{"f":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQK2R","m":"a7a6"},{"f":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQ1RK1","m":"e1g1"},{"f":"rnb1kb1r/1pq2ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQ1RK1","m":"d8c7"},{"f":"rnb1kb1r/1pq2ppp/p2ppn2/8/3NPP2/2N5/PPP1B1PP/R1BQ1RK1","m":"f2f4"},{"f":"r1b1kb1r/1pq2ppp/p1nppn2/8/3NPP2/2N5/PPP1B1PP/R1BQ1RK1","m":"b8c6"},{"f":"r1b1kb1r/1pq2ppp/p1nppn2/8/3NPP2/2N1B3/PPP1B1PP/R2Q1RK1","m":"c1e3"},{"f":"r1b1k2r/1pq1bppp/p1nppn2/8/3NPP2/2N1B3/PPP1B1PP/R2Q1RK1","m":"f8e7"},{"f":"r1b1k2r/1pq1bppp/p1nppn2/8/3NPP2/2N1B3/PPP1B1PP/R2Q1R1K","m":"g1h1"},{"f":"r1b2rk1/1pq1bppp/p1nppn2/8/3NPP2/2N1B3/PPP1B1PP/R2Q1R1K","m":"e8g8"}]},{"side":"b","kind":"open","name":"Gr\u00fcnfeld (Exchange)","sans":["d4","Nf6","c4","g6","Nc3","d5","cxd5","Nxd5","e4","Nxc3","bxc3","Bg7","Nf3","c5","Rb1","O-O","Be2","cxd4","cxd4","Qa5+","Bd2","Qxa2","O-O","Bg4"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"g8f6"},{"f":"rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR","m":"c2c4"},{"f":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR","m":"g7g6"},{"f":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR","m":"b1c3"},{"f":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR","m":"d7d5"},{"f":"rnbqkb1r/ppp1pp1p/5np1/3P4/3P4/2N5/PP2PPPP/R1BQKBNR","m":"c4d5"},{"f":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR","m":"f6d5"},{"f":"rnbqkb1r/ppp1pp1p/6p1/3n4/3PP3/2N5/PP3PPP/R1BQKBNR","m":"e2e4"},{"f":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2n5/PP3PPP/R1BQKBNR","m":"d5c3"},{"f":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR","m":"b2c3"},{"f":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR","m":"f8g7"},{"f":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R","m":"g1f3"},{"f":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R","m":"c7c5"},{"f":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/1RBQKB1R","m":"a1b1"},{"f":"rnbq1rk1/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/1RBQKB1R","m":"e8g8"},{"f":"rnbq1rk1/pp2ppbp/6p1/2p5/3PP3/2P2N2/P3BPPP/1RBQK2R","m":"f1e2"},{"f":"rnbq1rk1/pp2ppbp/6p1/8/3pP3/2P2N2/P3BPPP/1RBQK2R","m":"c5d4"},{"f":"rnbq1rk1/pp2ppbp/6p1/8/3PP3/5N2/P3BPPP/1RBQK2R","m":"c3d4"},{"f":"rnb2rk1/pp2ppbp/6p1/q7/3PP3/5N2/P3BPPP/1RBQK2R","m":"d8a5"},{"f":"rnb2rk1/pp2ppbp/6p1/q7/3PP3/5N2/P2BBPPP/1R1QK2R","m":"c1d2"},{"f":"rnb2rk1/pp2ppbp/6p1/8/3PP3/5N2/q2BBPPP/1R1QK2R","m":"a5a2"},{"f":"rnb2rk1/pp2ppbp/6p1/8/3PP3/5N2/q2BBPPP/1R1Q1RK1","m":"e1g1"},{"f":"rn3rk1/pp2ppbp/6p1/8/3PP1b1/5N2/q2BBPPP/1R1Q1RK1","m":"c8g4"}]},{"side":"b","kind":"open","name":"Nimzo-Indian (Rubinstein)","sans":["d4","Nf6","c4","e6","Nc3","Bb4","e3","O-O","Bd3","d5","Nf3","c5","O-O","Nc6","a3","Bxc3","bxc3","dxc4","Bxc4","Qc7"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"g8f6"},{"f":"rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR","m":"c2c4"},{"f":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/8/PP2PPPP/RNBQKBNR","m":"e7e6"},{"f":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/2N5/PP2PPPP/R1BQKBNR","m":"b1c3"},{"f":"rnbqk2r/pppp1ppp/4pn2/8/1bPP4/2N5/PP2PPPP/R1BQKBNR","m":"f8b4"},{"f":"rnbqk2r/pppp1ppp/4pn2/8/1bPP4/2N1P3/PP3PPP/R1BQKBNR","m":"e2e3"},{"f":"rnbq1rk1/pppp1ppp/4pn2/8/1bPP4/2N1P3/PP3PPP/R1BQKBNR","m":"e8g8"},{"f":"rnbq1rk1/pppp1ppp/4pn2/8/1bPP4/2NBP3/PP3PPP/R1BQK1NR","m":"f1d3"},{"f":"rnbq1rk1/ppp2ppp/4pn2/3p4/1bPP4/2NBP3/PP3PPP/R1BQK1NR","m":"d7d5"},{"f":"rnbq1rk1/ppp2ppp/4pn2/3p4/1bPP4/2NBPN2/PP3PPP/R1BQK2R","m":"g1f3"},{"f":"rnbq1rk1/pp3ppp/4pn2/2pp4/1bPP4/2NBPN2/PP3PPP/R1BQK2R","m":"c7c5"},{"f":"rnbq1rk1/pp3ppp/4pn2/2pp4/1bPP4/2NBPN2/PP3PPP/R1BQ1RK1","m":"e1g1"},{"f":"r1bq1rk1/pp3ppp/2n1pn2/2pp4/1bPP4/2NBPN2/PP3PPP/R1BQ1RK1","m":"b8c6"},{"f":"r1bq1rk1/pp3ppp/2n1pn2/2pp4/1bPP4/P1NBPN2/1P3PPP/R1BQ1RK1","m":"a2a3"},{"f":"r1bq1rk1/pp3ppp/2n1pn2/2pp4/2PP4/P1bBPN2/1P3PPP/R1BQ1RK1","m":"b4c3"},{"f":"r1bq1rk1/pp3ppp/2n1pn2/2pp4/2PP4/P1PBPN2/5PPP/R1BQ1RK1","m":"b2c3"},{"f":"r1bq1rk1/pp3ppp/2n1pn2/2p5/2pP4/P1PBPN2/5PPP/R1BQ1RK1","m":"d5c4"},{"f":"r1bq1rk1/pp3ppp/2n1pn2/2p5/2BP4/P1P1PN2/5PPP/R1BQ1RK1","m":"d3c4"},{"f":"r1b2rk1/ppq2ppp/2n1pn2/2p5/2BP4/P1P1PN2/5PPP/R1BQ1RK1","m":"d8c7"}]},{"side":"b","kind":"open","name":"Queen's Indian","sans":["d4","Nf6","c4","e6","Nf3","b6","g3","Ba6","b3","Bb4+","Bd2","Be7","Bg2","c6","Bc3","d5","Ne5","Nfd7","Nxd7","Nxd7"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"g8f6"},{"f":"rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR","m":"c2c4"},{"f":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/8/PP2PPPP/RNBQKBNR","m":"e7e6"},{"f":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R","m":"g1f3"},{"f":"rnbqkb1r/p1pp1ppp/1p2pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R","m":"b7b6"},{"f":"rnbqkb1r/p1pp1ppp/1p2pn2/8/2PP4/5NP1/PP2PP1P/RNBQKB1R","m":"g2g3"},{"f":"rn1qkb1r/p1pp1ppp/bp2pn2/8/2PP4/5NP1/PP2PP1P/RNBQKB1R","m":"c8a6"},{"f":"rn1qkb1r/p1pp1ppp/bp2pn2/8/2PP4/1P3NP1/P3PP1P/RNBQKB1R","m":"b2b3"},{"f":"rn1qk2r/p1pp1ppp/bp2pn2/8/1bPP4/1P3NP1/P3PP1P/RNBQKB1R","m":"f8b4"},{"f":"rn1qk2r/p1pp1ppp/bp2pn2/8/1bPP4/1P3NP1/P2BPP1P/RN1QKB1R","m":"c1d2"},{"f":"rn1qk2r/p1ppbppp/bp2pn2/8/2PP4/1P3NP1/P2BPP1P/RN1QKB1R","m":"b4e7"},{"f":"rn1qk2r/p1ppbppp/bp2pn2/8/2PP4/1P3NP1/P2BPPBP/RN1QK2R","m":"f1g2"},{"f":"rn1qk2r/p2pbppp/bpp1pn2/8/2PP4/1P3NP1/P2BPPBP/RN1QK2R","m":"c7c6"},{"f":"rn1qk2r/p2pbppp/bpp1pn2/8/2PP4/1PB2NP1/P3PPBP/RN1QK2R","m":"d2c3"},{"f":"rn1qk2r/p3bppp/bpp1pn2/3p4/2PP4/1PB2NP1/P3PPBP/RN1QK2R","m":"d7d5"},{"f":"rn1qk2r/p3bppp/bpp1pn2/3pN3/2PP4/1PB3P1/P3PPBP/RN1QK2R","m":"f3e5"},{"f":"rn1qk2r/p2nbppp/bpp1p3/3pN3/2PP4/1PB3P1/P3PPBP/RN1QK2R","m":"f6d7"},{"f":"rn1qk2r/p2Nbppp/bpp1p3/3p4/2PP4/1PB3P1/P3PPBP/RN1QK2R","m":"e5d7"},{"f":"r2qk2r/p2nbppp/bpp1p3/3p4/2PP4/1PB3P1/P3PPBP/RN1QK2R","m":"b8d7"}]},{"side":"b","kind":"open","name":"Slav (Czech)","sans":["d4","d5","c4","c6","Nf3","Nf6","Nc3","dxc4","a4","Bf5","e3","e6","Bxc4","Bb4","O-O","Nbd7","Qe2","Bg6","e4","O-O","Bd3","Bh5"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR","m":"d7d5"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR","m":"c2c4"},{"f":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR","m":"c7c6"},{"f":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R","m":"g1f3"},{"f":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R","m":"g8f6"},{"f":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R","m":"b1c3"},{"f":"rnbqkb1r/pp2pppp/2p2n2/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R","m":"d5c4"},{"f":"rnbqkb1r/pp2pppp/2p2n2/8/P1pP4/2N2N2/1P2PPPP/R1BQKB1R","m":"a2a4"},{"f":"rn1qkb1r/pp2pppp/2p2n2/5b2/P1pP4/2N2N2/1P2PPPP/R1BQKB1R","m":"c8f5"},{"f":"rn1qkb1r/pp2pppp/2p2n2/5b2/P1pP4/2N1PN2/1P3PPP/R1BQKB1R","m":"e2e3"},{"f":"rn1qkb1r/pp3ppp/2p1pn2/5b2/P1pP4/2N1PN2/1P3PPP/R1BQKB1R","m":"e7e6"},{"f":"rn1qkb1r/pp3ppp/2p1pn2/5b2/P1BP4/2N1PN2/1P3PPP/R1BQK2R","m":"f1c4"},{"f":"rn1qk2r/pp3ppp/2p1pn2/5b2/PbBP4/2N1PN2/1P3PPP/R1BQK2R","m":"f8b4"},{"f":"rn1qk2r/pp3ppp/2p1pn2/5b2/PbBP4/2N1PN2/1P3PPP/R1BQ1RK1","m":"e1g1"},{"f":"r2qk2r/pp1n1ppp/2p1pn2/5b2/PbBP4/2N1PN2/1P3PPP/R1BQ1RK1","m":"b8d7"},{"f":"r2qk2r/pp1n1ppp/2p1pn2/5b2/PbBP4/2N1PN2/1P2QPPP/R1B2RK1","m":"d1e2"},{"f":"r2qk2r/pp1n1ppp/2p1pnb1/8/PbBP4/2N1PN2/1P2QPPP/R1B2RK1","m":"f5g6"},{"f":"r2qk2r/pp1n1ppp/2p1pnb1/8/PbBPP3/2N2N2/1P2QPPP/R1B2RK1","m":"e3e4"},{"f":"r2q1rk1/pp1n1ppp/2p1pnb1/8/PbBPP3/2N2N2/1P2QPPP/R1B2RK1","m":"e8g8"},{"f":"r2q1rk1/pp1n1ppp/2p1pnb1/8/Pb1PP3/2NB1N2/1P2QPPP/R1B2RK1","m":"c4d3"},{"f":"r2q1rk1/pp1n1ppp/2p1pn2/7b/Pb1PP3/2NB1N2/1P2QPPP/R1B2RK1","m":"g6h5"}]},{"side":"b","kind":"open","name":"Dutch (Leningrad)","sans":["d4","f5","g3","Nf6","Bg2","g6","Nf3","Bg7","O-O","O-O","c4","d6","Nc3","Qe8","d5","Na6","Rb1","c6","b4","Bd7","Nd4"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkbnr/ppppp1pp/8/5p2/3P4/8/PPP1PPPP/RNBQKBNR","m":"f7f5"},{"f":"rnbqkbnr/ppppp1pp/8/5p2/3P4/6P1/PPP1PP1P/RNBQKBNR","m":"g2g3"},{"f":"rnbqkb1r/ppppp1pp/5n2/5p2/3P4/6P1/PPP1PP1P/RNBQKBNR","m":"g8f6"},{"f":"rnbqkb1r/ppppp1pp/5n2/5p2/3P4/6P1/PPP1PPBP/RNBQK1NR","m":"f1g2"},{"f":"rnbqkb1r/ppppp2p/5np1/5p2/3P4/6P1/PPP1PPBP/RNBQK1NR","m":"g7g6"},{"f":"rnbqkb1r/ppppp2p/5np1/5p2/3P4/5NP1/PPP1PPBP/RNBQK2R","m":"g1f3"},{"f":"rnbqk2r/ppppp1bp/5np1/5p2/3P4/5NP1/PPP1PPBP/RNBQK2R","m":"f8g7"},{"f":"rnbqk2r/ppppp1bp/5np1/5p2/3P4/5NP1/PPP1PPBP/RNBQ1RK1","m":"e1g1"},{"f":"rnbq1rk1/ppppp1bp/5np1/5p2/3P4/5NP1/PPP1PPBP/RNBQ1RK1","m":"e8g8"},{"f":"rnbq1rk1/ppppp1bp/5np1/5p2/2PP4/5NP1/PP2PPBP/RNBQ1RK1","m":"c2c4"},{"f":"rnbq1rk1/ppp1p1bp/3p1np1/5p2/2PP4/5NP1/PP2PPBP/RNBQ1RK1","m":"d7d6"},{"f":"rnbq1rk1/ppp1p1bp/3p1np1/5p2/2PP4/2N2NP1/PP2PPBP/R1BQ1RK1","m":"b1c3"},{"f":"rnb1qrk1/ppp1p1bp/3p1np1/5p2/2PP4/2N2NP1/PP2PPBP/R1BQ1RK1","m":"d8e8"},{"f":"rnb1qrk1/ppp1p1bp/3p1np1/3P1p2/2P5/2N2NP1/PP2PPBP/R1BQ1RK1","m":"d4d5"},{"f":"r1b1qrk1/ppp1p1bp/n2p1np1/3P1p2/2P5/2N2NP1/PP2PPBP/R1BQ1RK1","m":"b8a6"},{"f":"r1b1qrk1/ppp1p1bp/n2p1np1/3P1p2/2P5/2N2NP1/PP2PPBP/1RBQ1RK1","m":"a1b1"},{"f":"r1b1qrk1/pp2p1bp/n1pp1np1/3P1p2/2P5/2N2NP1/PP2PPBP/1RBQ1RK1","m":"c7c6"},{"f":"r1b1qrk1/pp2p1bp/n1pp1np1/3P1p2/1PP5/2N2NP1/P3PPBP/1RBQ1RK1","m":"b2b4"},{"f":"r3qrk1/pp1bp1bp/n1pp1np1/3P1p2/1PP5/2N2NP1/P3PPBP/1RBQ1RK1","m":"c8d7"},{"f":"r3qrk1/pp1bp1bp/n1pp1np1/3P1p2/1PPN4/2N3P1/P3PPBP/1RBQ1RK1","m":"f3d4"}]},{"side":"b","kind":"open","name":"Petroff Defense","sans":["e4","e5","Nf3","Nf6","Nxe5","d6","Nf3","Nxe4","d4","d5","Bd3","Nc6","O-O","Be7","c4","Nb4","Be2","O-O","Nc3","Bf5","a3","Nxc3","bxc3","Nc6"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR","m":"e7e5"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"g1f3"},{"f":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"g8f6"},{"f":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R","m":"f3e5"},{"f":"rnbqkb1r/ppp2ppp/3p1n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R","m":"d7d6"},{"f":"rnbqkb1r/ppp2ppp/3p1n2/8/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"e5f3"},{"f":"rnbqkb1r/ppp2ppp/3p4/8/4n3/5N2/PPPP1PPP/RNBQKB1R","m":"f6e4"},{"f":"rnbqkb1r/ppp2ppp/3p4/8/3Pn3/5N2/PPP2PPP/RNBQKB1R","m":"d2d4"},{"f":"rnbqkb1r/ppp2ppp/8/3p4/3Pn3/5N2/PPP2PPP/RNBQKB1R","m":"d6d5"},{"f":"rnbqkb1r/ppp2ppp/8/3p4/3Pn3/3B1N2/PPP2PPP/RNBQK2R","m":"f1d3"},{"f":"r1bqkb1r/ppp2ppp/2n5/3p4/3Pn3/3B1N2/PPP2PPP/RNBQK2R","m":"b8c6"},{"f":"r1bqkb1r/ppp2ppp/2n5/3p4/3Pn3/3B1N2/PPP2PPP/RNBQ1RK1","m":"e1g1"},{"f":"r1bqk2r/ppp1bppp/2n5/3p4/3Pn3/3B1N2/PPP2PPP/RNBQ1RK1","m":"f8e7"},{"f":"r1bqk2r/ppp1bppp/2n5/3p4/2PPn3/3B1N2/PP3PPP/RNBQ1RK1","m":"c2c4"},{"f":"r1bqk2r/ppp1bppp/8/3p4/1nPPn3/3B1N2/PP3PPP/RNBQ1RK1","m":"c6b4"},{"f":"r1bqk2r/ppp1bppp/8/3p4/1nPPn3/5N2/PP2BPPP/RNBQ1RK1","m":"d3e2"},{"f":"r1bq1rk1/ppp1bppp/8/3p4/1nPPn3/5N2/PP2BPPP/RNBQ1RK1","m":"e8g8"},{"f":"r1bq1rk1/ppp1bppp/8/3p4/1nPPn3/2N2N2/PP2BPPP/R1BQ1RK1","m":"b1c3"},{"f":"r2q1rk1/ppp1bppp/8/3p1b2/1nPPn3/2N2N2/PP2BPPP/R1BQ1RK1","m":"c8f5"},{"f":"r2q1rk1/ppp1bppp/8/3p1b2/1nPPn3/P1N2N2/1P2BPPP/R1BQ1RK1","m":"a2a3"},{"f":"r2q1rk1/ppp1bppp/8/3p1b2/1nPP4/P1n2N2/1P2BPPP/R1BQ1RK1","m":"e4c3"},{"f":"r2q1rk1/ppp1bppp/8/3p1b2/1nPP4/P1P2N2/4BPPP/R1BQ1RK1","m":"b2c3"},{"f":"r2q1rk1/ppp1bppp/2n5/3p1b2/2PP4/P1P2N2/4BPPP/R1BQ1RK1","m":"b4c6"}]},{"side":"b","kind":"open","name":"Berlin Defense","sans":["e4","e5","Nf3","Nc6","Bb5","Nf6","O-O","Nxe4","d4","Nd6","Bxc6","dxc6","dxe5","Nf5","Qxd8+","Kxd8","Nc3","Ke8","h3","h5","Bf4","Be7"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR","m":"e7e5"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"g1f3"},{"f":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"b8c6"},{"f":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R","m":"f1b5"},{"f":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R","m":"g8f6"},{"f":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1","m":"e1g1"},{"f":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1","m":"f6e4"},{"f":"r1bqkb1r/pppp1ppp/2n5/1B2p3/3Pn3/5N2/PPP2PPP/RNBQ1RK1","m":"d2d4"},{"f":"r1bqkb1r/pppp1ppp/2nn4/1B2p3/3P4/5N2/PPP2PPP/RNBQ1RK1","m":"e4d6"},{"f":"r1bqkb1r/pppp1ppp/2Bn4/4p3/3P4/5N2/PPP2PPP/RNBQ1RK1","m":"b5c6"},{"f":"r1bqkb1r/ppp2ppp/2pn4/4p3/3P4/5N2/PPP2PPP/RNBQ1RK1","m":"d7c6"},{"f":"r1bqkb1r/ppp2ppp/2pn4/4P3/8/5N2/PPP2PPP/RNBQ1RK1","m":"d4e5"},{"f":"r1bqkb1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNBQ1RK1","m":"d6f5"},{"f":"r1bQkb1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNB2RK1","m":"d1d8"},{"f":"r1bk1b1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNB2RK1","m":"e8d8"},{"f":"r1bk1b1r/ppp2ppp/2p5/4Pn2/8/2N2N2/PPP2PPP/R1B2RK1","m":"b1c3"},{"f":"r1b1kb1r/ppp2ppp/2p5/4Pn2/8/2N2N2/PPP2PPP/R1B2RK1","m":"d8e8"},{"f":"r1b1kb1r/ppp2ppp/2p5/4Pn2/8/2N2N1P/PPP2PP1/R1B2RK1","m":"h2h3"},{"f":"r1b1kb1r/ppp2pp1/2p5/4Pn1p/8/2N2N1P/PPP2PP1/R1B2RK1","m":"h7h5"},{"f":"r1b1kb1r/ppp2pp1/2p5/4Pn1p/5B2/2N2N1P/PPP2PP1/R4RK1","m":"c1f4"},{"f":"r1b1k2r/ppp1bpp1/2p5/4Pn1p/5B2/2N2N1P/PPP2PP1/R4RK1","m":"f8e7"}]},{"side":"b","kind":"open","name":"Philidor (Hanham)","sans":["e4","e5","Nf3","d6","d4","Nf6","Nc3","Nbd7","Bc4","Be7","O-O","O-O","Qe2","c6","a4","exd4","Nxd4","Re8","f3"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR","m":"e7e5"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"g1f3"},{"f":"rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"d7d6"},{"f":"rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R","m":"d2d4"},{"f":"rnbqkb1r/ppp2ppp/3p1n2/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R","m":"g8f6"},{"f":"rnbqkb1r/ppp2ppp/3p1n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R","m":"b1c3"},{"f":"r1bqkb1r/pppn1ppp/3p1n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R","m":"b8d7"},{"f":"r1bqkb1r/pppn1ppp/3p1n2/4p3/2BPP3/2N2N2/PPP2PPP/R1BQK2R","m":"f1c4"},{"f":"r1bqk2r/pppnbppp/3p1n2/4p3/2BPP3/2N2N2/PPP2PPP/R1BQK2R","m":"f8e7"},{"f":"r1bqk2r/pppnbppp/3p1n2/4p3/2BPP3/2N2N2/PPP2PPP/R1BQ1RK1","m":"e1g1"},{"f":"r1bq1rk1/pppnbppp/3p1n2/4p3/2BPP3/2N2N2/PPP2PPP/R1BQ1RK1","m":"e8g8"},{"f":"r1bq1rk1/pppnbppp/3p1n2/4p3/2BPP3/2N2N2/PPP1QPPP/R1B2RK1","m":"d1e2"},{"f":"r1bq1rk1/pp1nbppp/2pp1n2/4p3/2BPP3/2N2N2/PPP1QPPP/R1B2RK1","m":"c7c6"},{"f":"r1bq1rk1/pp1nbppp/2pp1n2/4p3/P1BPP3/2N2N2/1PP1QPPP/R1B2RK1","m":"a2a4"},{"f":"r1bq1rk1/pp1nbppp/2pp1n2/8/P1BpP3/2N2N2/1PP1QPPP/R1B2RK1","m":"e5d4"},{"f":"r1bq1rk1/pp1nbppp/2pp1n2/8/P1BNP3/2N5/1PP1QPPP/R1B2RK1","m":"f3d4"},{"f":"r1bqr1k1/pp1nbppp/2pp1n2/8/P1BNP3/2N5/1PP1QPPP/R1B2RK1","m":"f8e8"},{"f":"r1bqr1k1/pp1nbppp/2pp1n2/8/P1BNP3/2N2P2/1PP1Q1PP/R1B2RK1","m":"f2f3"}]},{"side":"b","kind":"open","name":"Alekhine Defense","sans":["e4","Nf6","e5","Nd5","d4","d6","Nf3","Bg4","Be2","e6","O-O","Be7","h3","Bh5","c4","Nb6","Nc3","O-O","Be3","d5","c5","Nc8"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkb1r/pppppppp/5n2/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"g8f6"},{"f":"rnbqkb1r/pppppppp/5n2/4P3/8/8/PPPP1PPP/RNBQKBNR","m":"e4e5"},{"f":"rnbqkb1r/pppppppp/8/3nP3/8/8/PPPP1PPP/RNBQKBNR","m":"f6d5"},{"f":"rnbqkb1r/pppppppp/8/3nP3/3P4/8/PPP2PPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkb1r/ppp1pppp/3p4/3nP3/3P4/8/PPP2PPP/RNBQKBNR","m":"d7d6"},{"f":"rnbqkb1r/ppp1pppp/3p4/3nP3/3P4/5N2/PPP2PPP/RNBQKB1R","m":"g1f3"},{"f":"rn1qkb1r/ppp1pppp/3p4/3nP3/3P2b1/5N2/PPP2PPP/RNBQKB1R","m":"c8g4"},{"f":"rn1qkb1r/ppp1pppp/3p4/3nP3/3P2b1/5N2/PPP1BPPP/RNBQK2R","m":"f1e2"},{"f":"rn1qkb1r/ppp2ppp/3pp3/3nP3/3P2b1/5N2/PPP1BPPP/RNBQK2R","m":"e7e6"},{"f":"rn1qkb1r/ppp2ppp/3pp3/3nP3/3P2b1/5N2/PPP1BPPP/RNBQ1RK1","m":"e1g1"},{"f":"rn1qk2r/ppp1bppp/3pp3/3nP3/3P2b1/5N2/PPP1BPPP/RNBQ1RK1","m":"f8e7"},{"f":"rn1qk2r/ppp1bppp/3pp3/3nP3/3P2b1/5N1P/PPP1BPP1/RNBQ1RK1","m":"h2h3"},{"f":"rn1qk2r/ppp1bppp/3pp3/3nP2b/3P4/5N1P/PPP1BPP1/RNBQ1RK1","m":"g4h5"},{"f":"rn1qk2r/ppp1bppp/3pp3/3nP2b/2PP4/5N1P/PP2BPP1/RNBQ1RK1","m":"c2c4"},{"f":"rn1qk2r/ppp1bppp/1n1pp3/4P2b/2PP4/5N1P/PP2BPP1/RNBQ1RK1","m":"d5b6"},{"f":"rn1qk2r/ppp1bppp/1n1pp3/4P2b/2PP4/2N2N1P/PP2BPP1/R1BQ1RK1","m":"b1c3"},{"f":"rn1q1rk1/ppp1bppp/1n1pp3/4P2b/2PP4/2N2N1P/PP2BPP1/R1BQ1RK1","m":"e8g8"},{"f":"rn1q1rk1/ppp1bppp/1n1pp3/4P2b/2PP4/2N1BN1P/PP2BPP1/R2Q1RK1","m":"c1e3"},{"f":"rn1q1rk1/ppp1bppp/1n2p3/3pP2b/2PP4/2N1BN1P/PP2BPP1/R2Q1RK1","m":"d6d5"},{"f":"rn1q1rk1/ppp1bppp/1n2p3/2PpP2b/3P4/2N1BN1P/PP2BPP1/R2Q1RK1","m":"c4c5"},{"f":"rnnq1rk1/ppp1bppp/4p3/2PpP2b/3P4/2N1BN1P/PP2BPP1/R2Q1RK1","m":"b6c8"}]},{"side":"b","kind":"open","name":"Modern Benoni","sans":["d4","Nf6","c4","c5","d5","e6","Nc3","exd5","cxd5","d6","e4","g6","Nf3","Bg7","Be2","O-O","O-O","Re8","Nd2","Na6","f3","Nc7"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"g8f6"},{"f":"rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR","m":"c2c4"},{"f":"rnbqkb1r/pp1ppppp/5n2/2p5/2PP4/8/PP2PPPP/RNBQKBNR","m":"c7c5"},{"f":"rnbqkb1r/pp1ppppp/5n2/2pP4/2P5/8/PP2PPPP/RNBQKBNR","m":"d4d5"},{"f":"rnbqkb1r/pp1p1ppp/4pn2/2pP4/2P5/8/PP2PPPP/RNBQKBNR","m":"e7e6"},{"f":"rnbqkb1r/pp1p1ppp/4pn2/2pP4/2P5/2N5/PP2PPPP/R1BQKBNR","m":"b1c3"},{"f":"rnbqkb1r/pp1p1ppp/5n2/2pp4/2P5/2N5/PP2PPPP/R1BQKBNR","m":"e6d5"},{"f":"rnbqkb1r/pp1p1ppp/5n2/2pP4/8/2N5/PP2PPPP/R1BQKBNR","m":"c4d5"},{"f":"rnbqkb1r/pp3ppp/3p1n2/2pP4/8/2N5/PP2PPPP/R1BQKBNR","m":"d7d6"},{"f":"rnbqkb1r/pp3ppp/3p1n2/2pP4/4P3/2N5/PP3PPP/R1BQKBNR","m":"e2e4"},{"f":"rnbqkb1r/pp3p1p/3p1np1/2pP4/4P3/2N5/PP3PPP/R1BQKBNR","m":"g7g6"},{"f":"rnbqkb1r/pp3p1p/3p1np1/2pP4/4P3/2N2N2/PP3PPP/R1BQKB1R","m":"g1f3"},{"f":"rnbqk2r/pp3pbp/3p1np1/2pP4/4P3/2N2N2/PP3PPP/R1BQKB1R","m":"f8g7"},{"f":"rnbqk2r/pp3pbp/3p1np1/2pP4/4P3/2N2N2/PP2BPPP/R1BQK2R","m":"f1e2"},{"f":"rnbq1rk1/pp3pbp/3p1np1/2pP4/4P3/2N2N2/PP2BPPP/R1BQK2R","m":"e8g8"},{"f":"rnbq1rk1/pp3pbp/3p1np1/2pP4/4P3/2N2N2/PP2BPPP/R1BQ1RK1","m":"e1g1"},{"f":"rnbqr1k1/pp3pbp/3p1np1/2pP4/4P3/2N2N2/PP2BPPP/R1BQ1RK1","m":"f8e8"},{"f":"rnbqr1k1/pp3pbp/3p1np1/2pP4/4P3/2N5/PP1NBPPP/R1BQ1RK1","m":"f3d2"},{"f":"r1bqr1k1/pp3pbp/n2p1np1/2pP4/4P3/2N5/PP1NBPPP/R1BQ1RK1","m":"b8a6"},{"f":"r1bqr1k1/pp3pbp/n2p1np1/2pP4/4P3/2N2P2/PP1NB1PP/R1BQ1RK1","m":"f2f3"},{"f":"r1bqr1k1/ppn2pbp/3p1np1/2pP4/4P3/2N2P2/PP1NB1PP/R1BQ1RK1","m":"a6c7"}]},{"side":"w","kind":"gambit","name":"Evans Gambit","sans":["e4","e5","Nf3","Nc6","Bc4","Bc5","b4","Bxb4","c3","Ba5","d4","exd4","O-O","d6","cxd4","Bb6","Nc3","Na5","Bg5","Ne7","Bd3","O-O"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR","m":"e7e5"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"g1f3"},{"f":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"b8c6"},{"f":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R","m":"f1c4"},{"f":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R","m":"f8c5"},{"f":"r1bqk1nr/pppp1ppp/2n5/2b1p3/1PB1P3/5N2/P1PP1PPP/RNBQK2R","m":"b2b4"},{"f":"r1bqk1nr/pppp1ppp/2n5/4p3/1bB1P3/5N2/P1PP1PPP/RNBQK2R","m":"c5b4"},{"f":"r1bqk1nr/pppp1ppp/2n5/4p3/1bB1P3/2P2N2/P2P1PPP/RNBQK2R","m":"c2c3"},{"f":"r1bqk1nr/pppp1ppp/2n5/b3p3/2B1P3/2P2N2/P2P1PPP/RNBQK2R","m":"b4a5"},{"f":"r1bqk1nr/pppp1ppp/2n5/b3p3/2BPP3/2P2N2/P4PPP/RNBQK2R","m":"d2d4"},{"f":"r1bqk1nr/pppp1ppp/2n5/b7/2BpP3/2P2N2/P4PPP/RNBQK2R","m":"e5d4"},{"f":"r1bqk1nr/pppp1ppp/2n5/b7/2BpP3/2P2N2/P4PPP/RNBQ1RK1","m":"e1g1"},{"f":"r1bqk1nr/ppp2ppp/2np4/b7/2BpP3/2P2N2/P4PPP/RNBQ1RK1","m":"d7d6"},{"f":"r1bqk1nr/ppp2ppp/2np4/b7/2BPP3/5N2/P4PPP/RNBQ1RK1","m":"c3d4"},{"f":"r1bqk1nr/ppp2ppp/1bnp4/8/2BPP3/5N2/P4PPP/RNBQ1RK1","m":"a5b6"},{"f":"r1bqk1nr/ppp2ppp/1bnp4/8/2BPP3/2N2N2/P4PPP/R1BQ1RK1","m":"b1c3"},{"f":"r1bqk1nr/ppp2ppp/1b1p4/n7/2BPP3/2N2N2/P4PPP/R1BQ1RK1","m":"c6a5"},{"f":"r1bqk1nr/ppp2ppp/1b1p4/n5B1/2BPP3/2N2N2/P4PPP/R2Q1RK1","m":"c1g5"},{"f":"r1bqk2r/ppp1nppp/1b1p4/n5B1/2BPP3/2N2N2/P4PPP/R2Q1RK1","m":"g8e7"},{"f":"r1bqk2r/ppp1nppp/1b1p4/n5B1/3PP3/2NB1N2/P4PPP/R2Q1RK1","m":"c4d3"},{"f":"r1bq1rk1/ppp1nppp/1b1p4/n5B1/3PP3/2NB1N2/P4PPP/R2Q1RK1","m":"e8g8"}]},{"side":"w","kind":"gambit","name":"King's Gambit (Kieseritzky)","sans":["e4","e5","f4","exf4","Nf3","g5","h4","g4","Ne5","Nf6","Bc4","d5","exd5","Bd6","d4","Nh5","Nc3"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR","m":"e7e5"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/4PP2/8/PPPP2PP/RNBQKBNR","m":"f2f4"},{"f":"rnbqkbnr/pppp1ppp/8/8/4Pp2/8/PPPP2PP/RNBQKBNR","m":"e5f4"},{"f":"rnbqkbnr/pppp1ppp/8/8/4Pp2/5N2/PPPP2PP/RNBQKB1R","m":"g1f3"},{"f":"rnbqkbnr/pppp1p1p/8/6p1/4Pp2/5N2/PPPP2PP/RNBQKB1R","m":"g7g5"},{"f":"rnbqkbnr/pppp1p1p/8/6p1/4Pp1P/5N2/PPPP2P1/RNBQKB1R","m":"h2h4"},{"f":"rnbqkbnr/pppp1p1p/8/8/4PppP/5N2/PPPP2P1/RNBQKB1R","m":"g5g4"},{"f":"rnbqkbnr/pppp1p1p/8/4N3/4PppP/8/PPPP2P1/RNBQKB1R","m":"f3e5"},{"f":"rnbqkb1r/pppp1p1p/5n2/4N3/4PppP/8/PPPP2P1/RNBQKB1R","m":"g8f6"},{"f":"rnbqkb1r/pppp1p1p/5n2/4N3/2B1PppP/8/PPPP2P1/RNBQK2R","m":"f1c4"},{"f":"rnbqkb1r/ppp2p1p/5n2/3pN3/2B1PppP/8/PPPP2P1/RNBQK2R","m":"d7d5"},{"f":"rnbqkb1r/ppp2p1p/5n2/3PN3/2B2ppP/8/PPPP2P1/RNBQK2R","m":"e4d5"},{"f":"rnbqk2r/ppp2p1p/3b1n2/3PN3/2B2ppP/8/PPPP2P1/RNBQK2R","m":"f8d6"},{"f":"rnbqk2r/ppp2p1p/3b1n2/3PN3/2BP1ppP/8/PPP3P1/RNBQK2R","m":"d2d4"},{"f":"rnbqk2r/ppp2p1p/3b4/3PN2n/2BP1ppP/8/PPP3P1/RNBQK2R","m":"f6h5"},{"f":"rnbqk2r/ppp2p1p/3b4/3PN2n/2BP1ppP/2N5/PPP3P1/R1BQK2R","m":"b1c3"}]},{"side":"w","kind":"gambit","name":"Danish Gambit","sans":["e4","e5","d4","exd4","c3","dxc3","Bc4","cxb2","Bxb2","d5","Bxd5","Nf6","Bxf7+","Kxf7","Qxd8","Bb4+","Qd2","Bxd2+","Nxd2"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR","m":"e7e5"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/3PP3/8/PPP2PPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR","m":"e5d4"},{"f":"rnbqkbnr/pppp1ppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR","m":"c2c3"},{"f":"rnbqkbnr/pppp1ppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR","m":"d4c3"},{"f":"rnbqkbnr/pppp1ppp/8/8/2B1P3/2p5/PP3PPP/RNBQK1NR","m":"f1c4"},{"f":"rnbqkbnr/pppp1ppp/8/8/2B1P3/8/Pp3PPP/RNBQK1NR","m":"c3b2"},{"f":"rnbqkbnr/pppp1ppp/8/8/2B1P3/8/PB3PPP/RN1QK1NR","m":"c1b2"},{"f":"rnbqkbnr/ppp2ppp/8/3p4/2B1P3/8/PB3PPP/RN1QK1NR","m":"d7d5"},{"f":"rnbqkbnr/ppp2ppp/8/3B4/4P3/8/PB3PPP/RN1QK1NR","m":"c4d5"},{"f":"rnbqkb1r/ppp2ppp/5n2/3B4/4P3/8/PB3PPP/RN1QK1NR","m":"g8f6"},{"f":"rnbqkb1r/ppp2Bpp/5n2/8/4P3/8/PB3PPP/RN1QK1NR","m":"d5f7"},{"f":"rnbq1b1r/ppp2kpp/5n2/8/4P3/8/PB3PPP/RN1QK1NR","m":"e8f7"},{"f":"rnbQ1b1r/ppp2kpp/5n2/8/4P3/8/PB3PPP/RN2K1NR","m":"d1d8"},{"f":"rnbQ3r/ppp2kpp/5n2/8/1b2P3/8/PB3PPP/RN2K1NR","m":"f8b4"},{"f":"rnb4r/ppp2kpp/5n2/8/1b2P3/8/PB1Q1PPP/RN2K1NR","m":"d8d2"},{"f":"rnb4r/ppp2kpp/5n2/8/4P3/8/PB1b1PPP/RN2K1NR","m":"b4d2"},{"f":"rnb4r/ppp2kpp/5n2/8/4P3/8/PB1N1PPP/R3K1NR","m":"b1d2"}]},{"side":"w","kind":"gambit","name":"Smith-Morra Gambit","sans":["e4","c5","d4","cxd4","c3","dxc3","Nxc3","Nc6","Nf3","d6","Bc4","e6","O-O","Nf6","Qe2","Be7","Rd1","e5","Bg5"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR","m":"c7c5"},{"f":"rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR","m":"c5d4"},{"f":"rnbqkbnr/pp1ppppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR","m":"c2c3"},{"f":"rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR","m":"d4c3"},{"f":"rnbqkbnr/pp1ppppp/8/8/4P3/2N5/PP3PPP/R1BQKBNR","m":"b1c3"},{"f":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR","m":"b8c6"},{"f":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R","m":"g1f3"},{"f":"r1bqkbnr/pp2pppp/2np4/8/4P3/2N2N2/PP3PPP/R1BQKB1R","m":"d7d6"},{"f":"r1bqkbnr/pp2pppp/2np4/8/2B1P3/2N2N2/PP3PPP/R1BQK2R","m":"f1c4"},{"f":"r1bqkbnr/pp3ppp/2npp3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R","m":"e7e6"},{"f":"r1bqkbnr/pp3ppp/2npp3/8/2B1P3/2N2N2/PP3PPP/R1BQ1RK1","m":"e1g1"},{"f":"r1bqkb1r/pp3ppp/2nppn2/8/2B1P3/2N2N2/PP3PPP/R1BQ1RK1","m":"g8f6"},{"f":"r1bqkb1r/pp3ppp/2nppn2/8/2B1P3/2N2N2/PP2QPPP/R1B2RK1","m":"d1e2"},{"f":"r1bqk2r/pp2bppp/2nppn2/8/2B1P3/2N2N2/PP2QPPP/R1B2RK1","m":"f8e7"},{"f":"r1bqk2r/pp2bppp/2nppn2/8/2B1P3/2N2N2/PP2QPPP/R1BR2K1","m":"f1d1"},{"f":"r1bqk2r/pp2bppp/2np1n2/4p3/2B1P3/2N2N2/PP2QPPP/R1BR2K1","m":"e6e5"},{"f":"r1bqk2r/pp2bppp/2np1n2/4p1B1/2B1P3/2N2N2/PP2QPPP/R2R2K1","m":"c1g5"}]},{"side":"w","kind":"gambit","name":"Blackmar-Diemer Gambit","sans":["d4","d5","e4","dxe4","Nc3","Nf6","f3","exf3","Nxf3","Bg4","h3","Bxf3","Qxf3","e6","Bd3","Nbd7","O-O","Bd6","Bg5"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR","m":"d7d5"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/3PP3/8/PPP2PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkbnr/ppp1pppp/8/8/3Pp3/8/PPP2PPP/RNBQKBNR","m":"d5e4"},{"f":"rnbqkbnr/ppp1pppp/8/8/3Pp3/2N5/PPP2PPP/R1BQKBNR","m":"b1c3"},{"f":"rnbqkb1r/ppp1pppp/5n2/8/3Pp3/2N5/PPP2PPP/R1BQKBNR","m":"g8f6"},{"f":"rnbqkb1r/ppp1pppp/5n2/8/3Pp3/2N2P2/PPP3PP/R1BQKBNR","m":"f2f3"},{"f":"rnbqkb1r/ppp1pppp/5n2/8/3P4/2N2p2/PPP3PP/R1BQKBNR","m":"e4f3"},{"f":"rnbqkb1r/ppp1pppp/5n2/8/3P4/2N2N2/PPP3PP/R1BQKB1R","m":"g1f3"},{"f":"rn1qkb1r/ppp1pppp/5n2/8/3P2b1/2N2N2/PPP3PP/R1BQKB1R","m":"c8g4"},{"f":"rn1qkb1r/ppp1pppp/5n2/8/3P2b1/2N2N1P/PPP3P1/R1BQKB1R","m":"h2h3"},{"f":"rn1qkb1r/ppp1pppp/5n2/8/3P4/2N2b1P/PPP3P1/R1BQKB1R","m":"g4f3"},{"f":"rn1qkb1r/ppp1pppp/5n2/8/3P4/2N2Q1P/PPP3P1/R1B1KB1R","m":"d1f3"},{"f":"rn1qkb1r/ppp2ppp/4pn2/8/3P4/2N2Q1P/PPP3P1/R1B1KB1R","m":"e7e6"},{"f":"rn1qkb1r/ppp2ppp/4pn2/8/3P4/2NB1Q1P/PPP3P1/R1B1K2R","m":"f1d3"},{"f":"r2qkb1r/pppn1ppp/4pn2/8/3P4/2NB1Q1P/PPP3P1/R1B1K2R","m":"b8d7"},{"f":"r2qkb1r/pppn1ppp/4pn2/8/3P4/2NB1Q1P/PPP3P1/R1B2RK1","m":"e1g1"},{"f":"r2qk2r/pppn1ppp/3bpn2/8/3P4/2NB1Q1P/PPP3P1/R1B2RK1","m":"f8d6"},{"f":"r2qk2r/pppn1ppp/3bpn2/6B1/3P4/2NB1Q1P/PPP3P1/R4RK1","m":"c1g5"}]},{"side":"w","kind":"gambit","name":"Scotch Gambit","sans":["e4","e5","Nf3","Nc6","d4","exd4","Bc4","Bc5","c3","Nf6","e5","d5","Bb5","Ne4","cxd4","Bb6","Nc3","O-O","Be3","Bg4"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR","m":"e7e5"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"g1f3"},{"f":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"b8c6"},{"f":"r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R","m":"d2d4"},{"f":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R","m":"e5d4"},{"f":"r1bqkbnr/pppp1ppp/2n5/8/2BpP3/5N2/PPP2PPP/RNBQK2R","m":"f1c4"},{"f":"r1bqk1nr/pppp1ppp/2n5/2b5/2BpP3/5N2/PPP2PPP/RNBQK2R","m":"f8c5"},{"f":"r1bqk1nr/pppp1ppp/2n5/2b5/2BpP3/2P2N2/PP3PPP/RNBQK2R","m":"c2c3"},{"f":"r1bqk2r/pppp1ppp/2n2n2/2b5/2BpP3/2P2N2/PP3PPP/RNBQK2R","m":"g8f6"},{"f":"r1bqk2r/pppp1ppp/2n2n2/2b1P3/2Bp4/2P2N2/PP3PPP/RNBQK2R","m":"e4e5"},{"f":"r1bqk2r/ppp2ppp/2n2n2/2bpP3/2Bp4/2P2N2/PP3PPP/RNBQK2R","m":"d7d5"},{"f":"r1bqk2r/ppp2ppp/2n2n2/1BbpP3/3p4/2P2N2/PP3PPP/RNBQK2R","m":"c4b5"},{"f":"r1bqk2r/ppp2ppp/2n5/1BbpP3/3pn3/2P2N2/PP3PPP/RNBQK2R","m":"f6e4"},{"f":"r1bqk2r/ppp2ppp/2n5/1BbpP3/3Pn3/5N2/PP3PPP/RNBQK2R","m":"c3d4"},{"f":"r1bqk2r/ppp2ppp/1bn5/1B1pP3/3Pn3/5N2/PP3PPP/RNBQK2R","m":"c5b6"},{"f":"r1bqk2r/ppp2ppp/1bn5/1B1pP3/3Pn3/2N2N2/PP3PPP/R1BQK2R","m":"b1c3"},{"f":"r1bq1rk1/ppp2ppp/1bn5/1B1pP3/3Pn3/2N2N2/PP3PPP/R1BQK2R","m":"e8g8"},{"f":"r1bq1rk1/ppp2ppp/1bn5/1B1pP3/3Pn3/2N1BN2/PP3PPP/R2QK2R","m":"c1e3"},{"f":"r2q1rk1/ppp2ppp/1bn5/1B1pP3/3Pn1b1/2N1BN2/PP3PPP/R2QK2R","m":"c8g4"}]},{"side":"w","kind":"gambit","name":"Vienna Gambit","sans":["e4","e5","Nc3","Nf6","f4","d5","fxe5","Nxe4","Nf3","Be7","d4","O-O","Bd3","f5","exf6","Bxf6","O-O","Nxc3","bxc3","Nc6"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR","m":"e7e5"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR","m":"b1c3"},{"f":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR","m":"g8f6"},{"f":"rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/2N5/PPPP2PP/R1BQKBNR","m":"f2f4"},{"f":"rnbqkb1r/ppp2ppp/5n2/3pp3/4PP2/2N5/PPPP2PP/R1BQKBNR","m":"d7d5"},{"f":"rnbqkb1r/ppp2ppp/5n2/3pP3/4P3/2N5/PPPP2PP/R1BQKBNR","m":"f4e5"},{"f":"rnbqkb1r/ppp2ppp/8/3pP3/4n3/2N5/PPPP2PP/R1BQKBNR","m":"f6e4"},{"f":"rnbqkb1r/ppp2ppp/8/3pP3/4n3/2N2N2/PPPP2PP/R1BQKB1R","m":"g1f3"},{"f":"rnbqk2r/ppp1bppp/8/3pP3/4n3/2N2N2/PPPP2PP/R1BQKB1R","m":"f8e7"},{"f":"rnbqk2r/ppp1bppp/8/3pP3/3Pn3/2N2N2/PPP3PP/R1BQKB1R","m":"d2d4"},{"f":"rnbq1rk1/ppp1bppp/8/3pP3/3Pn3/2N2N2/PPP3PP/R1BQKB1R","m":"e8g8"},{"f":"rnbq1rk1/ppp1bppp/8/3pP3/3Pn3/2NB1N2/PPP3PP/R1BQK2R","m":"f1d3"},{"f":"rnbq1rk1/ppp1b1pp/8/3pPp2/3Pn3/2NB1N2/PPP3PP/R1BQK2R","m":"f7f5"},{"f":"rnbq1rk1/ppp1b1pp/5P2/3p4/3Pn3/2NB1N2/PPP3PP/R1BQK2R","m":"e5f6"},{"f":"rnbq1rk1/ppp3pp/5b2/3p4/3Pn3/2NB1N2/PPP3PP/R1BQK2R","m":"e7f6"},{"f":"rnbq1rk1/ppp3pp/5b2/3p4/3Pn3/2NB1N2/PPP3PP/R1BQ1RK1","m":"e1g1"},{"f":"rnbq1rk1/ppp3pp/5b2/3p4/3P4/2nB1N2/PPP3PP/R1BQ1RK1","m":"e4c3"},{"f":"rnbq1rk1/ppp3pp/5b2/3p4/3P4/2PB1N2/P1P3PP/R1BQ1RK1","m":"b2c3"},{"f":"r1bq1rk1/ppp3pp/2n2b2/3p4/3P4/2PB1N2/P1P3PP/R1BQ1RK1","m":"b8c6"}]},{"side":"w","kind":"gambit","name":"Fried Liver Attack","sans":["e4","e5","Nf3","Nc6","Bc4","Nf6","Ng5","d5","exd5","Nxd5","Nxf7","Kxf7","Qf3+","Ke6","Nc3","Nb4","Qe4","c6","a3","Na6"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR","m":"e7e5"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"g1f3"},{"f":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"b8c6"},{"f":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R","m":"f1c4"},{"f":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R","m":"g8f6"},{"f":"r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R","m":"f3g5"},{"f":"r1bqkb1r/ppp2ppp/2n2n2/3pp1N1/2B1P3/8/PPPP1PPP/RNBQK2R","m":"d7d5"},{"f":"r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R","m":"e4d5"},{"f":"r1bqkb1r/ppp2ppp/2n5/3np1N1/2B5/8/PPPP1PPP/RNBQK2R","m":"f6d5"},{"f":"r1bqkb1r/ppp2Npp/2n5/3np3/2B5/8/PPPP1PPP/RNBQK2R","m":"g5f7"},{"f":"r1bq1b1r/ppp2kpp/2n5/3np3/2B5/8/PPPP1PPP/RNBQK2R","m":"e8f7"},{"f":"r1bq1b1r/ppp2kpp/2n5/3np3/2B5/5Q2/PPPP1PPP/RNB1K2R","m":"d1f3"},{"f":"r1bq1b1r/ppp3pp/2n1k3/3np3/2B5/5Q2/PPPP1PPP/RNB1K2R","m":"f7e6"},{"f":"r1bq1b1r/ppp3pp/2n1k3/3np3/2B5/2N2Q2/PPPP1PPP/R1B1K2R","m":"b1c3"},{"f":"r1bq1b1r/ppp3pp/4k3/3np3/1nB5/2N2Q2/PPPP1PPP/R1B1K2R","m":"c6b4"},{"f":"r1bq1b1r/ppp3pp/4k3/3np3/1nB1Q3/2N5/PPPP1PPP/R1B1K2R","m":"f3e4"},{"f":"r1bq1b1r/pp4pp/2p1k3/3np3/1nB1Q3/2N5/PPPP1PPP/R1B1K2R","m":"c7c6"},{"f":"r1bq1b1r/pp4pp/2p1k3/3np3/1nB1Q3/P1N5/1PPP1PPP/R1B1K2R","m":"a2a3"},{"f":"r1bq1b1r/pp4pp/n1p1k3/3np3/2B1Q3/P1N5/1PPP1PPP/R1B1K2R","m":"b4a6"}]},{"side":"w","kind":"gambit","name":"Max Lange Attack","sans":["e4","e5","Nf3","Nc6","Bc4","Nf6","d4","exd4","O-O","Bc5","e5","d5","exf6","dxc4","Re1+","Be6","Ng5","Qd5","Nc3","Qf5","Nce4","O-O-O"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR","m":"e7e5"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"g1f3"},{"f":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"b8c6"},{"f":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R","m":"f1c4"},{"f":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R","m":"g8f6"},{"f":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R","m":"d2d4"},{"f":"r1bqkb1r/pppp1ppp/2n2n2/8/2BpP3/5N2/PPP2PPP/RNBQK2R","m":"e5d4"},{"f":"r1bqkb1r/pppp1ppp/2n2n2/8/2BpP3/5N2/PPP2PPP/RNBQ1RK1","m":"e1g1"},{"f":"r1bqk2r/pppp1ppp/2n2n2/2b5/2BpP3/5N2/PPP2PPP/RNBQ1RK1","m":"f8c5"},{"f":"r1bqk2r/pppp1ppp/2n2n2/2b1P3/2Bp4/5N2/PPP2PPP/RNBQ1RK1","m":"e4e5"},{"f":"r1bqk2r/ppp2ppp/2n2n2/2bpP3/2Bp4/5N2/PPP2PPP/RNBQ1RK1","m":"d7d5"},{"f":"r1bqk2r/ppp2ppp/2n2P2/2bp4/2Bp4/5N2/PPP2PPP/RNBQ1RK1","m":"e5f6"},{"f":"r1bqk2r/ppp2ppp/2n2P2/2b5/2pp4/5N2/PPP2PPP/RNBQ1RK1","m":"d5c4"},{"f":"r1bqk2r/ppp2ppp/2n2P2/2b5/2pp4/5N2/PPP2PPP/RNBQR1K1","m":"f1e1"},{"f":"r2qk2r/ppp2ppp/2n1bP2/2b5/2pp4/5N2/PPP2PPP/RNBQR1K1","m":"c8e6"},{"f":"r2qk2r/ppp2ppp/2n1bP2/2b3N1/2pp4/8/PPP2PPP/RNBQR1K1","m":"f3g5"},{"f":"r3k2r/ppp2ppp/2n1bP2/2bq2N1/2pp4/8/PPP2PPP/RNBQR1K1","m":"d8d5"},{"f":"r3k2r/ppp2ppp/2n1bP2/2bq2N1/2pp4/2N5/PPP2PPP/R1BQR1K1","m":"b1c3"},{"f":"r3k2r/ppp2ppp/2n1bP2/2b2qN1/2pp4/2N5/PPP2PPP/R1BQR1K1","m":"d5f5"},{"f":"r3k2r/ppp2ppp/2n1bP2/2b2qN1/2ppN3/8/PPP2PPP/R1BQR1K1","m":"c3e4"},{"f":"2kr3r/ppp2ppp/2n1bP2/2b2qN1/2ppN3/8/PPP2PPP/R1BQR1K1","m":"e8c8"}]},{"side":"w","kind":"gambit","name":"Staunton Gambit (vs Dutch)","sans":["d4","f5","e4","fxe4","Nc3","Nf6","Bg5","e6","Nxe4","Be7","Bxf6","Bxf6","Nf3","O-O","Bd3","b6","Qe2","Bb7","Ng3"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkbnr/ppppp1pp/8/5p2/3P4/8/PPP1PPPP/RNBQKBNR","m":"f7f5"},{"f":"rnbqkbnr/ppppp1pp/8/5p2/3PP3/8/PPP2PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkbnr/ppppp1pp/8/8/3Pp3/8/PPP2PPP/RNBQKBNR","m":"f5e4"},{"f":"rnbqkbnr/ppppp1pp/8/8/3Pp3/2N5/PPP2PPP/R1BQKBNR","m":"b1c3"},{"f":"rnbqkb1r/ppppp1pp/5n2/8/3Pp3/2N5/PPP2PPP/R1BQKBNR","m":"g8f6"},{"f":"rnbqkb1r/ppppp1pp/5n2/6B1/3Pp3/2N5/PPP2PPP/R2QKBNR","m":"c1g5"},{"f":"rnbqkb1r/pppp2pp/4pn2/6B1/3Pp3/2N5/PPP2PPP/R2QKBNR","m":"e7e6"},{"f":"rnbqkb1r/pppp2pp/4pn2/6B1/3PN3/8/PPP2PPP/R2QKBNR","m":"c3e4"},{"f":"rnbqk2r/ppppb1pp/4pn2/6B1/3PN3/8/PPP2PPP/R2QKBNR","m":"f8e7"},{"f":"rnbqk2r/ppppb1pp/4pB2/8/3PN3/8/PPP2PPP/R2QKBNR","m":"g5f6"},{"f":"rnbqk2r/pppp2pp/4pb2/8/3PN3/8/PPP2PPP/R2QKBNR","m":"e7f6"},{"f":"rnbqk2r/pppp2pp/4pb2/8/3PN3/5N2/PPP2PPP/R2QKB1R","m":"g1f3"},{"f":"rnbq1rk1/pppp2pp/4pb2/8/3PN3/5N2/PPP2PPP/R2QKB1R","m":"e8g8"},{"f":"rnbq1rk1/pppp2pp/4pb2/8/3PN3/3B1N2/PPP2PPP/R2QK2R","m":"f1d3"},{"f":"rnbq1rk1/p1pp2pp/1p2pb2/8/3PN3/3B1N2/PPP2PPP/R2QK2R","m":"b7b6"},{"f":"rnbq1rk1/p1pp2pp/1p2pb2/8/3PN3/3B1N2/PPP1QPPP/R3K2R","m":"d1e2"},{"f":"rn1q1rk1/pbpp2pp/1p2pb2/8/3PN3/3B1N2/PPP1QPPP/R3K2R","m":"c8b7"},{"f":"rn1q1rk1/pbpp2pp/1p2pb2/8/3P4/3B1NN1/PPP1QPPP/R3K2R","m":"e4g3"}]},{"side":"b","kind":"gambit","name":"Benko Gambit","sans":["d4","Nf6","c4","c5","d5","b5","cxb5","a6","bxa6","Bxa6","Nc3","d6","e4","Bxf1","Kxf1","g6","g3","Bg7","Kg2","O-O","Nf3","Nbd7"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"g8f6"},{"f":"rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR","m":"c2c4"},{"f":"rnbqkb1r/pp1ppppp/5n2/2p5/2PP4/8/PP2PPPP/RNBQKBNR","m":"c7c5"},{"f":"rnbqkb1r/pp1ppppp/5n2/2pP4/2P5/8/PP2PPPP/RNBQKBNR","m":"d4d5"},{"f":"rnbqkb1r/p2ppppp/5n2/1ppP4/2P5/8/PP2PPPP/RNBQKBNR","m":"b7b5"},{"f":"rnbqkb1r/p2ppppp/5n2/1PpP4/8/8/PP2PPPP/RNBQKBNR","m":"c4b5"},{"f":"rnbqkb1r/3ppppp/p4n2/1PpP4/8/8/PP2PPPP/RNBQKBNR","m":"a7a6"},{"f":"rnbqkb1r/3ppppp/P4n2/2pP4/8/8/PP2PPPP/RNBQKBNR","m":"b5a6"},{"f":"rn1qkb1r/3ppppp/b4n2/2pP4/8/8/PP2PPPP/RNBQKBNR","m":"c8a6"},{"f":"rn1qkb1r/3ppppp/b4n2/2pP4/8/2N5/PP2PPPP/R1BQKBNR","m":"b1c3"},{"f":"rn1qkb1r/4pppp/b2p1n2/2pP4/8/2N5/PP2PPPP/R1BQKBNR","m":"d7d6"},{"f":"rn1qkb1r/4pppp/b2p1n2/2pP4/4P3/2N5/PP3PPP/R1BQKBNR","m":"e2e4"},{"f":"rn1qkb1r/4pppp/3p1n2/2pP4/4P3/2N5/PP3PPP/R1BQKbNR","m":"a6f1"},{"f":"rn1qkb1r/4pppp/3p1n2/2pP4/4P3/2N5/PP3PPP/R1BQ1KNR","m":"e1f1"},{"f":"rn1qkb1r/4pp1p/3p1np1/2pP4/4P3/2N5/PP3PPP/R1BQ1KNR","m":"g7g6"},{"f":"rn1qkb1r/4pp1p/3p1np1/2pP4/4P3/2N3P1/PP3P1P/R1BQ1KNR","m":"g2g3"},{"f":"rn1qk2r/4ppbp/3p1np1/2pP4/4P3/2N3P1/PP3P1P/R1BQ1KNR","m":"f8g7"},{"f":"rn1qk2r/4ppbp/3p1np1/2pP4/4P3/2N3P1/PP3PKP/R1BQ2NR","m":"f1g2"},{"f":"rn1q1rk1/4ppbp/3p1np1/2pP4/4P3/2N3P1/PP3PKP/R1BQ2NR","m":"e8g8"},{"f":"rn1q1rk1/4ppbp/3p1np1/2pP4/4P3/2N2NP1/PP3PKP/R1BQ3R","m":"g1f3"},{"f":"r2q1rk1/3nppbp/3p1np1/2pP4/4P3/2N2NP1/PP3PKP/R1BQ3R","m":"b8d7"}]},{"side":"b","kind":"gambit","name":"Albin Countergambit","sans":["d4","d5","c4","e5","dxe5","d4","Nf3","Nc6","g3","Be6","Nbd2","Qd7","Bg2","O-O-O","O-O"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR","m":"d7d5"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR","m":"c2c4"},{"f":"rnbqkbnr/ppp2ppp/8/3pp3/2PP4/8/PP2PPPP/RNBQKBNR","m":"e7e5"},{"f":"rnbqkbnr/ppp2ppp/8/3pP3/2P5/8/PP2PPPP/RNBQKBNR","m":"d4e5"},{"f":"rnbqkbnr/ppp2ppp/8/4P3/2Pp4/8/PP2PPPP/RNBQKBNR","m":"d5d4"},{"f":"rnbqkbnr/ppp2ppp/8/4P3/2Pp4/5N2/PP2PPPP/RNBQKB1R","m":"g1f3"},{"f":"r1bqkbnr/ppp2ppp/2n5/4P3/2Pp4/5N2/PP2PPPP/RNBQKB1R","m":"b8c6"},{"f":"r1bqkbnr/ppp2ppp/2n5/4P3/2Pp4/5NP1/PP2PP1P/RNBQKB1R","m":"g2g3"},{"f":"r2qkbnr/ppp2ppp/2n1b3/4P3/2Pp4/5NP1/PP2PP1P/RNBQKB1R","m":"c8e6"},{"f":"r2qkbnr/ppp2ppp/2n1b3/4P3/2Pp4/5NP1/PP1NPP1P/R1BQKB1R","m":"b1d2"},{"f":"r3kbnr/pppq1ppp/2n1b3/4P3/2Pp4/5NP1/PP1NPP1P/R1BQKB1R","m":"d8d7"},{"f":"r3kbnr/pppq1ppp/2n1b3/4P3/2Pp4/5NP1/PP1NPPBP/R1BQK2R","m":"f1g2"},{"f":"2kr1bnr/pppq1ppp/2n1b3/4P3/2Pp4/5NP1/PP1NPPBP/R1BQK2R","m":"e8c8"},{"f":"2kr1bnr/pppq1ppp/2n1b3/4P3/2Pp4/5NP1/PP1NPPBP/R1BQ1RK1","m":"e1g1"}]},{"side":"b","kind":"gambit","name":"Budapest Gambit","sans":["d4","Nf6","c4","e5","dxe5","Ng4","Bf4","Nc6","Nf3","Bb4+","Nbd2","Qe7","a3","Ngxe5","axb4","Nxf3+","Nxf3","Qxb4+"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"g8f6"},{"f":"rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR","m":"c2c4"},{"f":"rnbqkb1r/pppp1ppp/5n2/4p3/2PP4/8/PP2PPPP/RNBQKBNR","m":"e7e5"},{"f":"rnbqkb1r/pppp1ppp/5n2/4P3/2P5/8/PP2PPPP/RNBQKBNR","m":"d4e5"},{"f":"rnbqkb1r/pppp1ppp/8/4P3/2P3n1/8/PP2PPPP/RNBQKBNR","m":"f6g4"},{"f":"rnbqkb1r/pppp1ppp/8/4P3/2P2Bn1/8/PP2PPPP/RN1QKBNR","m":"c1f4"},{"f":"r1bqkb1r/pppp1ppp/2n5/4P3/2P2Bn1/8/PP2PPPP/RN1QKBNR","m":"b8c6"},{"f":"r1bqkb1r/pppp1ppp/2n5/4P3/2P2Bn1/5N2/PP2PPPP/RN1QKB1R","m":"g1f3"},{"f":"r1bqk2r/pppp1ppp/2n5/4P3/1bP2Bn1/5N2/PP2PPPP/RN1QKB1R","m":"f8b4"},{"f":"r1bqk2r/pppp1ppp/2n5/4P3/1bP2Bn1/5N2/PP1NPPPP/R2QKB1R","m":"b1d2"},{"f":"r1b1k2r/ppppqppp/2n5/4P3/1bP2Bn1/5N2/PP1NPPPP/R2QKB1R","m":"d8e7"},{"f":"r1b1k2r/ppppqppp/2n5/4P3/1bP2Bn1/P4N2/1P1NPPPP/R2QKB1R","m":"a2a3"},{"f":"r1b1k2r/ppppqppp/2n5/4n3/1bP2B2/P4N2/1P1NPPPP/R2QKB1R","m":"g4e5"},{"f":"r1b1k2r/ppppqppp/2n5/4n3/1PP2B2/5N2/1P1NPPPP/R2QKB1R","m":"a3b4"},{"f":"r1b1k2r/ppppqppp/2n5/8/1PP2B2/5n2/1P1NPPPP/R2QKB1R","m":"e5f3"},{"f":"r1b1k2r/ppppqppp/2n5/8/1PP2B2/5N2/1P2PPPP/R2QKB1R","m":"d2f3"},{"f":"r1b1k2r/pppp1ppp/2n5/8/1qP2B2/5N2/1P2PPPP/R2QKB1R","m":"e7b4"}]},{"side":"b","kind":"gambit","name":"Englund Gambit (trap)","sans":["d4","e5","dxe5","Nc6","Nf3","Qe7","Bf4","Qb4+","Bd2","Qxb2","Bc3","Bb4","Qd2","Bxc3","Nxc3"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR","m":"e7e5"},{"f":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR","m":"d4e5"},{"f":"r1bqkbnr/pppp1ppp/2n5/4P3/8/8/PPP1PPPP/RNBQKBNR","m":"b8c6"},{"f":"r1bqkbnr/pppp1ppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R","m":"g1f3"},{"f":"r1b1kbnr/ppppqppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R","m":"d8e7"},{"f":"r1b1kbnr/ppppqppp/2n5/4P3/5B2/5N2/PPP1PPPP/RN1QKB1R","m":"c1f4"},{"f":"r1b1kbnr/pppp1ppp/2n5/4P3/1q3B2/5N2/PPP1PPPP/RN1QKB1R","m":"e7b4"},{"f":"r1b1kbnr/pppp1ppp/2n5/4P3/1q6/5N2/PPPBPPPP/RN1QKB1R","m":"f4d2"},{"f":"r1b1kbnr/pppp1ppp/2n5/4P3/8/5N2/PqPBPPPP/RN1QKB1R","m":"b4b2"},{"f":"r1b1kbnr/pppp1ppp/2n5/4P3/8/2B2N2/PqP1PPPP/RN1QKB1R","m":"d2c3"},{"f":"r1b1k1nr/pppp1ppp/2n5/4P3/1b6/2B2N2/PqP1PPPP/RN1QKB1R","m":"f8b4"},{"f":"r1b1k1nr/pppp1ppp/2n5/4P3/1b6/2B2N2/PqPQPPPP/RN2KB1R","m":"d1d2"},{"f":"r1b1k1nr/pppp1ppp/2n5/4P3/8/2b2N2/PqPQPPPP/RN2KB1R","m":"b4c3"},{"f":"r1b1k1nr/pppp1ppp/2n5/4P3/8/2N2N2/PqPQPPPP/R3KB1R","m":"b1c3"}]},{"side":"b","kind":"gambit","name":"Latvian Gambit","sans":["e4","e5","Nf3","f5","Nxe5","Qf6","d4","d6","Nc4","fxe4","Nc3","Qg6","Ne3","c6","Be2","Be7"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR","m":"e7e5"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"g1f3"},{"f":"rnbqkbnr/pppp2pp/8/4pp2/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"f7f5"},{"f":"rnbqkbnr/pppp2pp/8/4Np2/4P3/8/PPPP1PPP/RNBQKB1R","m":"f3e5"},{"f":"rnb1kbnr/pppp2pp/5q2/4Np2/4P3/8/PPPP1PPP/RNBQKB1R","m":"d8f6"},{"f":"rnb1kbnr/pppp2pp/5q2/4Np2/3PP3/8/PPP2PPP/RNBQKB1R","m":"d2d4"},{"f":"rnb1kbnr/ppp3pp/3p1q2/4Np2/3PP3/8/PPP2PPP/RNBQKB1R","m":"d7d6"},{"f":"rnb1kbnr/ppp3pp/3p1q2/5p2/2NPP3/8/PPP2PPP/RNBQKB1R","m":"e5c4"},{"f":"rnb1kbnr/ppp3pp/3p1q2/8/2NPp3/8/PPP2PPP/RNBQKB1R","m":"f5e4"},{"f":"rnb1kbnr/ppp3pp/3p1q2/8/2NPp3/2N5/PPP2PPP/R1BQKB1R","m":"b1c3"},{"f":"rnb1kbnr/ppp3pp/3p2q1/8/2NPp3/2N5/PPP2PPP/R1BQKB1R","m":"f6g6"},{"f":"rnb1kbnr/ppp3pp/3p2q1/8/3Pp3/2N1N3/PPP2PPP/R1BQKB1R","m":"c4e3"},{"f":"rnb1kbnr/pp4pp/2pp2q1/8/3Pp3/2N1N3/PPP2PPP/R1BQKB1R","m":"c7c6"},{"f":"rnb1kbnr/pp4pp/2pp2q1/8/3Pp3/2N1N3/PPP1BPPP/R1BQK2R","m":"f1e2"},{"f":"rnb1k1nr/pp2b1pp/2pp2q1/8/3Pp3/2N1N3/PPP1BPPP/R1BQK2R","m":"f8e7"}]},{"side":"b","kind":"gambit","name":"Marshall Attack (vs Ruy)","sans":["e4","e5","Nf3","Nc6","Bb5","a6","Ba4","Nf6","O-O","Be7","Re1","b5","Bb3","O-O","c3","d5","exd5","Nxd5","Nxe5","Nxe5","Rxe5","c6","d4","Bd6","Re1","Qh4"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR","m":"e7e5"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"g1f3"},{"f":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"b8c6"},{"f":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R","m":"f1b5"},{"f":"r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R","m":"a7a6"},{"f":"r1bqkbnr/1ppp1ppp/p1n5/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R","m":"b5a4"},{"f":"r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R","m":"g8f6"},{"f":"r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQ1RK1","m":"e1g1"},{"f":"r1bqk2r/1pppbppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQ1RK1","m":"f8e7"},{"f":"r1bqk2r/1pppbppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQR1K1","m":"f1e1"},{"f":"r1bqk2r/2ppbppp/p1n2n2/1p2p3/B3P3/5N2/PPPP1PPP/RNBQR1K1","m":"b7b5"},{"f":"r1bqk2r/2ppbppp/p1n2n2/1p2p3/4P3/1B3N2/PPPP1PPP/RNBQR1K1","m":"a4b3"},{"f":"r1bq1rk1/2ppbppp/p1n2n2/1p2p3/4P3/1B3N2/PPPP1PPP/RNBQR1K1","m":"e8g8"},{"f":"r1bq1rk1/2ppbppp/p1n2n2/1p2p3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1","m":"c2c3"},{"f":"r1bq1rk1/2p1bppp/p1n2n2/1p1pp3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1","m":"d7d5"},{"f":"r1bq1rk1/2p1bppp/p1n2n2/1p1Pp3/8/1BP2N2/PP1P1PPP/RNBQR1K1","m":"e4d5"},{"f":"r1bq1rk1/2p1bppp/p1n5/1p1np3/8/1BP2N2/PP1P1PPP/RNBQR1K1","m":"f6d5"},{"f":"r1bq1rk1/2p1bppp/p1n5/1p1nN3/8/1BP5/PP1P1PPP/RNBQR1K1","m":"f3e5"},{"f":"r1bq1rk1/2p1bppp/p7/1p1nn3/8/1BP5/PP1P1PPP/RNBQR1K1","m":"c6e5"},{"f":"r1bq1rk1/2p1bppp/p7/1p1nR3/8/1BP5/PP1P1PPP/RNBQ2K1","m":"e1e5"},{"f":"r1bq1rk1/4bppp/p1p5/1p1nR3/8/1BP5/PP1P1PPP/RNBQ2K1","m":"c7c6"},{"f":"r1bq1rk1/4bppp/p1p5/1p1nR3/3P4/1BP5/PP3PPP/RNBQ2K1","m":"d2d4"},{"f":"r1bq1rk1/5ppp/p1pb4/1p1nR3/3P4/1BP5/PP3PPP/RNBQ2K1","m":"e7d6"},{"f":"r1bq1rk1/5ppp/p1pb4/1p1n4/3P4/1BP5/PP3PPP/RNBQR1K1","m":"e5e1"},{"f":"r1b2rk1/5ppp/p1pb4/1p1n4/3P3q/1BP5/PP3PPP/RNBQR1K1","m":"d8h4"}]},{"side":"b","kind":"gambit","name":"Traxler Counterattack","sans":["e4","e5","Nf3","Nc6","Bc4","Nf6","Ng5","Bc5","Nxf7","Bxf2+","Kxf2","Nxe4+","Ke3","Qh4","g3","Nxg3"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR","m":"e7e5"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"g1f3"},{"f":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"b8c6"},{"f":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R","m":"f1c4"},{"f":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R","m":"g8f6"},{"f":"r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R","m":"f3g5"},{"f":"r1bqk2r/pppp1ppp/2n2n2/2b1p1N1/2B1P3/8/PPPP1PPP/RNBQK2R","m":"f8c5"},{"f":"r1bqk2r/pppp1Npp/2n2n2/2b1p3/2B1P3/8/PPPP1PPP/RNBQK2R","m":"g5f7"},{"f":"r1bqk2r/pppp1Npp/2n2n2/4p3/2B1P3/8/PPPP1bPP/RNBQK2R","m":"c5f2"},{"f":"r1bqk2r/pppp1Npp/2n2n2/4p3/2B1P3/8/PPPP1KPP/RNBQ3R","m":"e1f2"},{"f":"r1bqk2r/pppp1Npp/2n5/4p3/2B1n3/8/PPPP1KPP/RNBQ3R","m":"f6e4"},{"f":"r1bqk2r/pppp1Npp/2n5/4p3/2B1n3/4K3/PPPP2PP/RNBQ3R","m":"f2e3"},{"f":"r1b1k2r/pppp1Npp/2n5/4p3/2B1n2q/4K3/PPPP2PP/RNBQ3R","m":"d8h4"},{"f":"r1b1k2r/pppp1Npp/2n5/4p3/2B1n2q/4K1P1/PPPP3P/RNBQ3R","m":"g2g3"},{"f":"r1b1k2r/pppp1Npp/2n5/4p3/2B4q/4K1n1/PPPP3P/RNBQ3R","m":"e4g3"}]},{"side":"b","kind":"gambit","name":"Schliemann Gambit","sans":["e4","e5","Nf3","Nc6","Bb5","f5","Nc3","fxe4","Nxe4","d5","Nxe5","dxe4","Nxc6","Qg5","Qe2","Nf6"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR","m":"e7e5"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"g1f3"},{"f":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"b8c6"},{"f":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R","m":"f1b5"},{"f":"r1bqkbnr/pppp2pp/2n5/1B2pp2/4P3/5N2/PPPP1PPP/RNBQK2R","m":"f7f5"},{"f":"r1bqkbnr/pppp2pp/2n5/1B2pp2/4P3/2N2N2/PPPP1PPP/R1BQK2R","m":"b1c3"},{"f":"r1bqkbnr/pppp2pp/2n5/1B2p3/4p3/2N2N2/PPPP1PPP/R1BQK2R","m":"f5e4"},{"f":"r1bqkbnr/pppp2pp/2n5/1B2p3/4N3/5N2/PPPP1PPP/R1BQK2R","m":"c3e4"},{"f":"r1bqkbnr/ppp3pp/2n5/1B1pp3/4N3/5N2/PPPP1PPP/R1BQK2R","m":"d7d5"},{"f":"r1bqkbnr/ppp3pp/2n5/1B1pN3/4N3/8/PPPP1PPP/R1BQK2R","m":"f3e5"},{"f":"r1bqkbnr/ppp3pp/2n5/1B2N3/4p3/8/PPPP1PPP/R1BQK2R","m":"d5e4"},{"f":"r1bqkbnr/ppp3pp/2N5/1B6/4p3/8/PPPP1PPP/R1BQK2R","m":"e5c6"},{"f":"r1b1kbnr/ppp3pp/2N5/1B4q1/4p3/8/PPPP1PPP/R1BQK2R","m":"d8g5"},{"f":"r1b1kbnr/ppp3pp/2N5/1B4q1/4p3/8/PPPPQPPP/R1B1K2R","m":"d1e2"},{"f":"r1b1kb1r/ppp3pp/2N2n2/1B4q1/4p3/8/PPPPQPPP/R1B1K2R","m":"g8f6"}]},{"side":"b","kind":"gambit","name":"Winawer Poisoned Pawn","sans":["e4","e6","d4","d5","Nc3","Bb4","e5","c5","a3","Bxc3+","bxc3","Ne7","Qg4","Qc7","Qxg7","Rg8","Qxh7","cxd4","Ne2","Nbc6","f4","Bd7"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e7e6"},{"f":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR","m":"d7d5"},{"f":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR","m":"b1c3"},{"f":"rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR","m":"f8b4"},{"f":"rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR","m":"e4e5"},{"f":"rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/2N5/PPP2PPP/R1BQKBNR","m":"c7c5"},{"f":"rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/P1N5/1PP2PPP/R1BQKBNR","m":"a2a3"},{"f":"rnbqk1nr/pp3ppp/4p3/2ppP3/3P4/P1b5/1PP2PPP/R1BQKBNR","m":"b4c3"},{"f":"rnbqk1nr/pp3ppp/4p3/2ppP3/3P4/P1P5/2P2PPP/R1BQKBNR","m":"b2c3"},{"f":"rnbqk2r/pp2nppp/4p3/2ppP3/3P4/P1P5/2P2PPP/R1BQKBNR","m":"g8e7"},{"f":"rnbqk2r/pp2nppp/4p3/2ppP3/3P2Q1/P1P5/2P2PPP/R1B1KBNR","m":"d1g4"},{"f":"rnb1k2r/ppq1nppp/4p3/2ppP3/3P2Q1/P1P5/2P2PPP/R1B1KBNR","m":"d8c7"},{"f":"rnb1k2r/ppq1npQp/4p3/2ppP3/3P4/P1P5/2P2PPP/R1B1KBNR","m":"g4g7"},{"f":"rnb1k1r1/ppq1npQp/4p3/2ppP3/3P4/P1P5/2P2PPP/R1B1KBNR","m":"h8g8"},{"f":"rnb1k1r1/ppq1np1Q/4p3/2ppP3/3P4/P1P5/2P2PPP/R1B1KBNR","m":"g7h7"},{"f":"rnb1k1r1/ppq1np1Q/4p3/3pP3/3p4/P1P5/2P2PPP/R1B1KBNR","m":"c5d4"},{"f":"rnb1k1r1/ppq1np1Q/4p3/3pP3/3p4/P1P5/2P1NPPP/R1B1KB1R","m":"g1e2"},{"f":"r1b1k1r1/ppq1np1Q/2n1p3/3pP3/3p4/P1P5/2P1NPPP/R1B1KB1R","m":"b8c6"},{"f":"r1b1k1r1/ppq1np1Q/2n1p3/3pP3/3p1P2/P1P5/2P1N1PP/R1B1KB1R","m":"f2f4"},{"f":"r3k1r1/ppqbnp1Q/2n1p3/3pP3/3p1P2/P1P5/2P1N1PP/R1B1KB1R","m":"c8d7"}]},{"side":"w","kind":"study","name":"Hanging Pawns \u00b7 Main line: \u2026c5, the safe \u2026Nc6 setup","note":"Black's calm choice, near equal. Don't grab on d7 \u2014 just develop (Be2, O-O), then h3 and aim for c3 and a Na4\u2013c5 plan.","sans":["d4","d5","Nc3","Nf6","Bf4","c5","e3","cxd4","exd4","a6","Nf3","Nc6","Ne5","Bd7","Be2","e6","O-O","Be7","Re1","O-O","h3"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR","m":"d7d5"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR","m":"b1c3"},{"f":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR","m":"g8f6"},{"f":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR","m":"c1f4"},{"f":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2N5/PPP1PPPP/R2QKBNR","m":"c7c5"},{"f":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2N1P3/PPP2PPP/R2QKBNR","m":"e2e3"},{"f":"rnbqkb1r/pp2pppp/5n2/3p4/3p1B2/2N1P3/PPP2PPP/R2QKBNR","m":"c5d4"},{"f":"rnbqkb1r/pp2pppp/5n2/3p4/3P1B2/2N5/PPP2PPP/R2QKBNR","m":"e3d4"},{"f":"rnbqkb1r/1p2pppp/p4n2/3p4/3P1B2/2N5/PPP2PPP/R2QKBNR","m":"a7a6"},{"f":"rnbqkb1r/1p2pppp/p4n2/3p4/3P1B2/2N2N2/PPP2PPP/R2QKB1R","m":"g1f3"},{"f":"r1bqkb1r/1p2pppp/p1n2n2/3p4/3P1B2/2N2N2/PPP2PPP/R2QKB1R","m":"b8c6"},{"f":"r1bqkb1r/1p2pppp/p1n2n2/3pN3/3P1B2/2N5/PPP2PPP/R2QKB1R","m":"f3e5"},{"f":"r2qkb1r/1p1bpppp/p1n2n2/3pN3/3P1B2/2N5/PPP2PPP/R2QKB1R","m":"c8d7"},{"f":"r2qkb1r/1p1bpppp/p1n2n2/3pN3/3P1B2/2N5/PPP1BPPP/R2QK2R","m":"f1e2"},{"f":"r2qkb1r/1p1b1ppp/p1n1pn2/3pN3/3P1B2/2N5/PPP1BPPP/R2QK2R","m":"e7e6"},{"f":"r2qkb1r/1p1b1ppp/p1n1pn2/3pN3/3P1B2/2N5/PPP1BPPP/R2Q1RK1","m":"e1g1"},{"f":"r2qk2r/1p1bbppp/p1n1pn2/3pN3/3P1B2/2N5/PPP1BPPP/R2Q1RK1","m":"f8e7"},{"f":"r2qk2r/1p1bbppp/p1n1pn2/3pN3/3P1B2/2N5/PPP1BPPP/R2QR1K1","m":"f1e1"},{"f":"r2q1rk1/1p1bbppp/p1n1pn2/3pN3/3P1B2/2N5/PPP1BPPP/R2QR1K1","m":"e8g8"},{"f":"r2q1rk1/1p1bbppp/p1n1pn2/3pN3/3P1B2/2N4P/PPP1BPP1/R2QR1K1","m":"h2h3"}]},{"side":"w","kind":"study","name":"Hanging Pawns \u00b7 Main line: \u2026Bg4, the critical race","note":"Both sides attack. Key rules: avoid Bd3 (it blocks the queen from c3), play Kb1 + Bc1 for safety, push g5/h4 fast, and drop the knight back to e2 when \u2026b4 comes.","sans":["d4","d5","Nc3","Nf6","Bf4","c5","e3","cxd4","exd4","a6","Nf3","Bg4","h3","Bxf3","Qxf3","Nc6","O-O-O","e6","g4","Bd6","Be3","Qa5","g5","Nd7","Kb1","Rc8","Bc1","b5","h4","b4","Ne2"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR","m":"d7d5"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR","m":"b1c3"},{"f":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR","m":"g8f6"},{"f":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR","m":"c1f4"},{"f":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2N5/PPP1PPPP/R2QKBNR","m":"c7c5"},{"f":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2N1P3/PPP2PPP/R2QKBNR","m":"e2e3"},{"f":"rnbqkb1r/pp2pppp/5n2/3p4/3p1B2/2N1P3/PPP2PPP/R2QKBNR","m":"c5d4"},{"f":"rnbqkb1r/pp2pppp/5n2/3p4/3P1B2/2N5/PPP2PPP/R2QKBNR","m":"e3d4"},{"f":"rnbqkb1r/1p2pppp/p4n2/3p4/3P1B2/2N5/PPP2PPP/R2QKBNR","m":"a7a6"},{"f":"rnbqkb1r/1p2pppp/p4n2/3p4/3P1B2/2N2N2/PPP2PPP/R2QKB1R","m":"g1f3"},{"f":"rn1qkb1r/1p2pppp/p4n2/3p4/3P1Bb1/2N2N2/PPP2PPP/R2QKB1R","m":"c8g4"},{"f":"rn1qkb1r/1p2pppp/p4n2/3p4/3P1Bb1/2N2N1P/PPP2PP1/R2QKB1R","m":"h2h3"},{"f":"rn1qkb1r/1p2pppp/p4n2/3p4/3P1B2/2N2b1P/PPP2PP1/R2QKB1R","m":"g4f3"},{"f":"rn1qkb1r/1p2pppp/p4n2/3p4/3P1B2/2N2Q1P/PPP2PP1/R3KB1R","m":"d1f3"},{"f":"r2qkb1r/1p2pppp/p1n2n2/3p4/3P1B2/2N2Q1P/PPP2PP1/R3KB1R","m":"b8c6"},{"f":"r2qkb1r/1p2pppp/p1n2n2/3p4/3P1B2/2N2Q1P/PPP2PP1/2KR1B1R","m":"e1c1"},{"f":"r2qkb1r/1p3ppp/p1n1pn2/3p4/3P1B2/2N2Q1P/PPP2PP1/2KR1B1R","m":"e7e6"},{"f":"r2qkb1r/1p3ppp/p1n1pn2/3p4/3P1BP1/2N2Q1P/PPP2P2/2KR1B1R","m":"g2g4"},{"f":"r2qk2r/1p3ppp/p1nbpn2/3p4/3P1BP1/2N2Q1P/PPP2P2/2KR1B1R","m":"f8d6"},{"f":"r2qk2r/1p3ppp/p1nbpn2/3p4/3P2P1/2N1BQ1P/PPP2P2/2KR1B1R","m":"f4e3"},{"f":"r3k2r/1p3ppp/p1nbpn2/q2p4/3P2P1/2N1BQ1P/PPP2P2/2KR1B1R","m":"d8a5"},{"f":"r3k2r/1p3ppp/p1nbpn2/q2p2P1/3P4/2N1BQ1P/PPP2P2/2KR1B1R","m":"g4g5"},{"f":"r3k2r/1p1n1ppp/p1nbp3/q2p2P1/3P4/2N1BQ1P/PPP2P2/2KR1B1R","m":"f6d7"},{"f":"r3k2r/1p1n1ppp/p1nbp3/q2p2P1/3P4/2N1BQ1P/PPP2P2/1K1R1B1R","m":"c1b1"},{"f":"2r1k2r/1p1n1ppp/p1nbp3/q2p2P1/3P4/2N1BQ1P/PPP2P2/1K1R1B1R","m":"a8c8"},{"f":"2r1k2r/1p1n1ppp/p1nbp3/q2p2P1/3P4/2N2Q1P/PPP2P2/1KBR1B1R","m":"e3c1"},{"f":"2r1k2r/3n1ppp/p1nbp3/qp1p2P1/3P4/2N2Q1P/PPP2P2/1KBR1B1R","m":"b7b5"},{"f":"2r1k2r/3n1ppp/p1nbp3/qp1p2P1/3P3P/2N2Q2/PPP2P2/1KBR1B1R","m":"h3h4"},{"f":"2r1k2r/3n1ppp/p1nbp3/q2p2P1/1p1P3P/2N2Q2/PPP2P2/1KBR1B1R","m":"b5b4"},{"f":"2r1k2r/3n1ppp/p1nbp3/q2p2P1/1p1P3P/5Q2/PPP1NP2/1KBR1B1R","m":"c3e2"}]},{"side":"w","kind":"study","name":"Hanging Pawns \u00b7 Trap: 4\u2026Nc6? loses to 5.Nb5","note":"The c7 pressure: Nb5 and Bf4 hit c7, and \u2026Na6 is no longer available. Black loses material (Nc7+ next).","sans":["d4","d5","Nc3","Nf6","Bf4","c5","e3","Nc6","Nb5","Bg4","f3"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR","m":"d7d5"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR","m":"b1c3"},{"f":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR","m":"g8f6"},{"f":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR","m":"c1f4"},{"f":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2N5/PPP1PPPP/R2QKBNR","m":"c7c5"},{"f":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2N1P3/PPP2PPP/R2QKBNR","m":"e2e3"},{"f":"r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/2N1P3/PPP2PPP/R2QKBNR","m":"b8c6"},{"f":"r1bqkb1r/pp2pppp/2n2n2/1Npp4/3P1B2/4P3/PPP2PPP/R2QKBNR","m":"c3b5"},{"f":"r2qkb1r/pp2pppp/2n2n2/1Npp4/3P1Bb1/4P3/PPP2PPP/R2QKBNR","m":"c8g4"},{"f":"r2qkb1r/pp2pppp/2n2n2/1Npp4/3P1Bb1/4PP2/PPP3PP/R2QKBNR","m":"f2f3"}]},{"side":"w","kind":"study","name":"Hanging Pawns \u00b7 Trap: 4\u2026e6? 5.Nb5! and c3","note":"White gets a safe London setup with the knight on b5 instead of d2, and Black's a6 knight and a8 rook are awkward. Support the knight with a4.","sans":["d4","d5","Nc3","Nf6","Bf4","c5","e3","e6","Nb5","Na6","c3","Be7","h3","O-O","Nf3","Bd7","a4"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR","m":"d7d5"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR","m":"b1c3"},{"f":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR","m":"g8f6"},{"f":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR","m":"c1f4"},{"f":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2N5/PPP1PPPP/R2QKBNR","m":"c7c5"},{"f":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2N1P3/PPP2PPP/R2QKBNR","m":"e2e3"},{"f":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/2N1P3/PPP2PPP/R2QKBNR","m":"e7e6"},{"f":"rnbqkb1r/pp3ppp/4pn2/1Npp4/3P1B2/4P3/PPP2PPP/R2QKBNR","m":"c3b5"},{"f":"r1bqkb1r/pp3ppp/n3pn2/1Npp4/3P1B2/4P3/PPP2PPP/R2QKBNR","m":"b8a6"},{"f":"r1bqkb1r/pp3ppp/n3pn2/1Npp4/3P1B2/2P1P3/PP3PPP/R2QKBNR","m":"c2c3"},{"f":"r1bqk2r/pp2bppp/n3pn2/1Npp4/3P1B2/2P1P3/PP3PPP/R2QKBNR","m":"f8e7"},{"f":"r1bqk2r/pp2bppp/n3pn2/1Npp4/3P1B2/2P1P2P/PP3PP1/R2QKBNR","m":"h2h3"},{"f":"r1bq1rk1/pp2bppp/n3pn2/1Npp4/3P1B2/2P1P2P/PP3PP1/R2QKBNR","m":"e8g8"},{"f":"r1bq1rk1/pp2bppp/n3pn2/1Npp4/3P1B2/2P1PN1P/PP3PP1/R2QKB1R","m":"g1f3"},{"f":"r2q1rk1/pp1bbppp/n3pn2/1Npp4/3P1B2/2P1PN1P/PP3PP1/R2QKB1R","m":"c8d7"},{"f":"r2q1rk1/pp1bbppp/n3pn2/1Npp4/P2P1B2/2P1PN1P/1P3PP1/R2QKB1R","m":"a2a4"}]},{"side":"w","kind":"study","name":"Hanging Pawns \u00b7 Sideline: 3\u2026e6 4.e3 Bd6 5.Qf3!","note":"Qf3 stops Bxf4 doubling your pawns, stops \u2026Ne4 and prepares long castling for a g4/h4 attack.","sans":["d4","d5","Nc3","Nf6","Bf4","e6","e3","Bd6","Qf3","O-O","O-O-O","Nbd7","Bd3"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR","m":"d7d5"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR","m":"b1c3"},{"f":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR","m":"g8f6"},{"f":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR","m":"c1f4"},{"f":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR","m":"e7e6"},{"f":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N1P3/PPP2PPP/R2QKBNR","m":"e2e3"},{"f":"rnbqk2r/ppp2ppp/3bpn2/3p4/3P1B2/2N1P3/PPP2PPP/R2QKBNR","m":"f8d6"},{"f":"rnbqk2r/ppp2ppp/3bpn2/3p4/3P1B2/2N1PQ2/PPP2PPP/R3KBNR","m":"d1f3"},{"f":"rnbq1rk1/ppp2ppp/3bpn2/3p4/3P1B2/2N1PQ2/PPP2PPP/R3KBNR","m":"e8g8"},{"f":"rnbq1rk1/ppp2ppp/3bpn2/3p4/3P1B2/2N1PQ2/PPP2PPP/2KR1BNR","m":"e1c1"},{"f":"r1bq1rk1/pppn1ppp/3bpn2/3p4/3P1B2/2N1PQ2/PPP2PPP/2KR1BNR","m":"b8d7"},{"f":"r1bq1rk1/pppn1ppp/3bpn2/3p4/3P1B2/2NBPQ2/PPP2PPP/2KR2NR","m":"f1d3"}]},{"side":"w","kind":"study","name":"Hanging Pawns \u00b7 vs \u2026g6: the 'battery attack' setup","note":"His recommendation: Be2 + Nf3 + O-O, then Ne5 \u2014 instead of rushing h4. After \u2026Qxc6 Bb5 hits the queen and aims for Na4/c3/Nc5.","sans":["d4","Nf6","Nc3","d5","Bf4","g6","e3","Bg7","Nf3","O-O","Be2","c5","O-O","cxd4","exd4","Nc6","Ne5","Qb6","Nxc6","Qxc6","Bb5"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"g8f6"},{"f":"rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR","m":"b1c3"},{"f":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR","m":"d7d5"},{"f":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR","m":"c1f4"},{"f":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR","m":"g7g6"},{"f":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P1B2/2N1P3/PPP2PPP/R2QKBNR","m":"e2e3"},{"f":"rnbqk2r/ppp1ppbp/5np1/3p4/3P1B2/2N1P3/PPP2PPP/R2QKBNR","m":"f8g7"},{"f":"rnbqk2r/ppp1ppbp/5np1/3p4/3P1B2/2N1PN2/PPP2PPP/R2QKB1R","m":"g1f3"},{"f":"rnbq1rk1/ppp1ppbp/5np1/3p4/3P1B2/2N1PN2/PPP2PPP/R2QKB1R","m":"e8g8"},{"f":"rnbq1rk1/ppp1ppbp/5np1/3p4/3P1B2/2N1PN2/PPP1BPPP/R2QK2R","m":"f1e2"},{"f":"rnbq1rk1/pp2ppbp/5np1/2pp4/3P1B2/2N1PN2/PPP1BPPP/R2QK2R","m":"c7c5"},{"f":"rnbq1rk1/pp2ppbp/5np1/2pp4/3P1B2/2N1PN2/PPP1BPPP/R2Q1RK1","m":"e1g1"},{"f":"rnbq1rk1/pp2ppbp/5np1/3p4/3p1B2/2N1PN2/PPP1BPPP/R2Q1RK1","m":"c5d4"},{"f":"rnbq1rk1/pp2ppbp/5np1/3p4/3P1B2/2N2N2/PPP1BPPP/R2Q1RK1","m":"e3d4"},{"f":"r1bq1rk1/pp2ppbp/2n2np1/3p4/3P1B2/2N2N2/PPP1BPPP/R2Q1RK1","m":"b8c6"},{"f":"r1bq1rk1/pp2ppbp/2n2np1/3pN3/3P1B2/2N5/PPP1BPPP/R2Q1RK1","m":"f3e5"},{"f":"r1b2rk1/pp2ppbp/1qn2np1/3pN3/3P1B2/2N5/PPP1BPPP/R2Q1RK1","m":"d8b6"},{"f":"r1b2rk1/pp2ppbp/1qN2np1/3p4/3P1B2/2N5/PPP1BPPP/R2Q1RK1","m":"e5c6"},{"f":"r1b2rk1/pp2ppbp/2q2np1/3p4/3P1B2/2N5/PPP1BPPP/R2Q1RK1","m":"b6c6"},{"f":"r1b2rk1/pp2ppbp/2q2np1/1B1p4/3P1B2/2N5/PPP2PPP/R2Q1RK1","m":"e2b5"}]},{"side":"w","kind":"study","name":"Hanging Pawns \u00b7 vs \u2026g6 and \u2026Bg4: Ne5 first","note":"Black has to trade on e2. You castle long and have the dream attack: h4\u2013h5 and g4.","sans":["d4","Nf6","Nc3","d5","Bf4","g6","e3","Bg7","Nf3","O-O","Be2","Bg4","Ne5","Bxe2","Qxe2","c6","h4"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"g8f6"},{"f":"rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR","m":"b1c3"},{"f":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR","m":"d7d5"},{"f":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR","m":"c1f4"},{"f":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR","m":"g7g6"},{"f":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P1B2/2N1P3/PPP2PPP/R2QKBNR","m":"e2e3"},{"f":"rnbqk2r/ppp1ppbp/5np1/3p4/3P1B2/2N1P3/PPP2PPP/R2QKBNR","m":"f8g7"},{"f":"rnbqk2r/ppp1ppbp/5np1/3p4/3P1B2/2N1PN2/PPP2PPP/R2QKB1R","m":"g1f3"},{"f":"rnbq1rk1/ppp1ppbp/5np1/3p4/3P1B2/2N1PN2/PPP2PPP/R2QKB1R","m":"e8g8"},{"f":"rnbq1rk1/ppp1ppbp/5np1/3p4/3P1B2/2N1PN2/PPP1BPPP/R2QK2R","m":"f1e2"},{"f":"rn1q1rk1/ppp1ppbp/5np1/3p4/3P1Bb1/2N1PN2/PPP1BPPP/R2QK2R","m":"c8g4"},{"f":"rn1q1rk1/ppp1ppbp/5np1/3pN3/3P1Bb1/2N1P3/PPP1BPPP/R2QK2R","m":"f3e5"},{"f":"rn1q1rk1/ppp1ppbp/5np1/3pN3/3P1B2/2N1P3/PPP1bPPP/R2QK2R","m":"g4e2"},{"f":"rn1q1rk1/ppp1ppbp/5np1/3pN3/3P1B2/2N1P3/PPP1QPPP/R3K2R","m":"d1e2"},{"f":"rn1q1rk1/pp2ppbp/2p2np1/3pN3/3P1B2/2N1P3/PPP1QPPP/R3K2R","m":"c7c6"},{"f":"rn1q1rk1/pp2ppbp/2p2np1/3pN3/3P1B1P/2N1P3/PPP1QPP1/R3K2R","m":"h2h4"}]},{"side":"w","kind":"study","name":"Hanging Pawns \u00b7 vs early \u2026Bf5 (2\u2026Bf5): f3 and e4","note":"With the knight not yet on f6, e4 is possible: kick the bishop with f3/e4, then h4 and Bg5 hits the queen.","sans":["d4","d5","Nc3","Bf5","f3","e6","e4","Bg6","h4","h5","Bg5"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR","m":"d7d5"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR","m":"b1c3"},{"f":"rn1qkbnr/ppp1pppp/8/3p1b2/3P4/2N5/PPP1PPPP/R1BQKBNR","m":"c8f5"},{"f":"rn1qkbnr/ppp1pppp/8/3p1b2/3P4/2N2P2/PPP1P1PP/R1BQKBNR","m":"f2f3"},{"f":"rn1qkbnr/ppp2ppp/4p3/3p1b2/3P4/2N2P2/PPP1P1PP/R1BQKBNR","m":"e7e6"},{"f":"rn1qkbnr/ppp2ppp/4p3/3p1b2/3PP3/2N2P2/PPP3PP/R1BQKBNR","m":"e2e4"},{"f":"rn1qkbnr/ppp2ppp/4p1b1/3p4/3PP3/2N2P2/PPP3PP/R1BQKBNR","m":"f5g6"},{"f":"rn1qkbnr/ppp2ppp/4p1b1/3p4/3PP2P/2N2P2/PPP3P1/R1BQKBNR","m":"h2h4"},{"f":"rn1qkbnr/ppp2pp1/4p1b1/3p3p/3PP2P/2N2P2/PPP3P1/R1BQKBNR","m":"h7h5"},{"f":"rn1qkbnr/ppp2pp1/4p1b1/3p2Bp/3PP2P/2N2P2/PPP3P1/R2QKBNR","m":"c1g5"}]},{"side":"w","kind":"study","name":"Hanging Pawns \u00b7 vs \u2026Bf5 (3\u2026Bf5): pawn storm, \u2026h6","note":"Prepare e4, castle long and make Black commit. Black plays \u2026a6 to stop Nb5. Remember: attack where he castles.","sans":["d4","d5","Nc3","Nf6","Bf4","Bf5","f3","e6","g4","Bg6","h4","h6","e3","a6","Bd3","Bxd3","Qxd3","c5","Nge2","Nc6","O-O-O"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR","m":"d7d5"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR","m":"b1c3"},{"f":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR","m":"g8f6"},{"f":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR","m":"c1f4"},{"f":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P1B2/2N5/PPP1PPPP/R2QKBNR","m":"c8f5"},{"f":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P1B2/2N2P2/PPP1P1PP/R2QKBNR","m":"f2f3"},{"f":"rn1qkb1r/ppp2ppp/4pn2/3p1b2/3P1B2/2N2P2/PPP1P1PP/R2QKBNR","m":"e7e6"},{"f":"rn1qkb1r/ppp2ppp/4pn2/3p1b2/3P1BP1/2N2P2/PPP1P2P/R2QKBNR","m":"g2g4"},{"f":"rn1qkb1r/ppp2ppp/4pnb1/3p4/3P1BP1/2N2P2/PPP1P2P/R2QKBNR","m":"f5g6"},{"f":"rn1qkb1r/ppp2ppp/4pnb1/3p4/3P1BPP/2N2P2/PPP1P3/R2QKBNR","m":"h2h4"},{"f":"rn1qkb1r/ppp2pp1/4pnbp/3p4/3P1BPP/2N2P2/PPP1P3/R2QKBNR","m":"h7h6"},{"f":"rn1qkb1r/ppp2pp1/4pnbp/3p4/3P1BPP/2N1PP2/PPP5/R2QKBNR","m":"e2e3"},{"f":"rn1qkb1r/1pp2pp1/p3pnbp/3p4/3P1BPP/2N1PP2/PPP5/R2QKBNR","m":"a7a6"},{"f":"rn1qkb1r/1pp2pp1/p3pnbp/3p4/3P1BPP/2NBPP2/PPP5/R2QK1NR","m":"f1d3"},{"f":"rn1qkb1r/1pp2pp1/p3pn1p/3p4/3P1BPP/2NbPP2/PPP5/R2QK1NR","m":"g6d3"},{"f":"rn1qkb1r/1pp2pp1/p3pn1p/3p4/3P1BPP/2NQPP2/PPP5/R3K1NR","m":"d1d3"},{"f":"rn1qkb1r/1p3pp1/p3pn1p/2pp4/3P1BPP/2NQPP2/PPP5/R3K1NR","m":"c7c5"},{"f":"rn1qkb1r/1p3pp1/p3pn1p/2pp4/3P1BPP/2NQPP2/PPP1N3/R3K2R","m":"g1e2"},{"f":"r2qkb1r/1p3pp1/p1n1pn1p/2pp4/3P1BPP/2NQPP2/PPP1N3/R3K2R","m":"b8c6"},{"f":"r2qkb1r/1p3pp1/p1n1pn1p/2pp4/3P1BPP/2NQPP2/PPP1N3/2KR3R","m":"e1c1"}]},{"side":"w","kind":"study","name":"Hanging Pawns \u00b7 vs \u2026Bf5 (3\u2026Bf5): pawn storm, \u2026h5","note":"After \u2026h5 you can't allow hxg4, so g5. Once the bishops are traded, g6! creates a huge weakness and Black can hardly castle.","sans":["d4","d5","Nc3","Nf6","Bf4","Bf5","f3","e6","g4","Bg6","h4","h5","g5","Nfd7","e3","a6","Bd3","Bxd3","Qxd3","c5","Nge2","Nc6","g6","f6","O-O-O"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR","m":"d7d5"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR","m":"b1c3"},{"f":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR","m":"g8f6"},{"f":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR","m":"c1f4"},{"f":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P1B2/2N5/PPP1PPPP/R2QKBNR","m":"c8f5"},{"f":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P1B2/2N2P2/PPP1P1PP/R2QKBNR","m":"f2f3"},{"f":"rn1qkb1r/ppp2ppp/4pn2/3p1b2/3P1B2/2N2P2/PPP1P1PP/R2QKBNR","m":"e7e6"},{"f":"rn1qkb1r/ppp2ppp/4pn2/3p1b2/3P1BP1/2N2P2/PPP1P2P/R2QKBNR","m":"g2g4"},{"f":"rn1qkb1r/ppp2ppp/4pnb1/3p4/3P1BP1/2N2P2/PPP1P2P/R2QKBNR","m":"f5g6"},{"f":"rn1qkb1r/ppp2ppp/4pnb1/3p4/3P1BPP/2N2P2/PPP1P3/R2QKBNR","m":"h2h4"},{"f":"rn1qkb1r/ppp2pp1/4pnb1/3p3p/3P1BPP/2N2P2/PPP1P3/R2QKBNR","m":"h7h5"},{"f":"rn1qkb1r/ppp2pp1/4pnb1/3p2Pp/3P1B1P/2N2P2/PPP1P3/R2QKBNR","m":"g4g5"},{"f":"rn1qkb1r/pppn1pp1/4p1b1/3p2Pp/3P1B1P/2N2P2/PPP1P3/R2QKBNR","m":"f6d7"},{"f":"rn1qkb1r/pppn1pp1/4p1b1/3p2Pp/3P1B1P/2N1PP2/PPP5/R2QKBNR","m":"e2e3"},{"f":"rn1qkb1r/1ppn1pp1/p3p1b1/3p2Pp/3P1B1P/2N1PP2/PPP5/R2QKBNR","m":"a7a6"},{"f":"rn1qkb1r/1ppn1pp1/p3p1b1/3p2Pp/3P1B1P/2NBPP2/PPP5/R2QK1NR","m":"f1d3"},{"f":"rn1qkb1r/1ppn1pp1/p3p3/3p2Pp/3P1B1P/2NbPP2/PPP5/R2QK1NR","m":"g6d3"},{"f":"rn1qkb1r/1ppn1pp1/p3p3/3p2Pp/3P1B1P/2NQPP2/PPP5/R3K1NR","m":"d1d3"},{"f":"rn1qkb1r/1p1n1pp1/p3p3/2pp2Pp/3P1B1P/2NQPP2/PPP5/R3K1NR","m":"c7c5"},{"f":"rn1qkb1r/1p1n1pp1/p3p3/2pp2Pp/3P1B1P/2NQPP2/PPP1N3/R3K2R","m":"g1e2"},{"f":"r2qkb1r/1p1n1pp1/p1n1p3/2pp2Pp/3P1B1P/2NQPP2/PPP1N3/R3K2R","m":"b8c6"},{"f":"r2qkb1r/1p1n1pp1/p1n1p1P1/2pp3p/3P1B1P/2NQPP2/PPP1N3/R3K2R","m":"g5g6"},{"f":"r2qkb1r/1p1n2p1/p1n1ppP1/2pp3p/3P1B1P/2NQPP2/PPP1N3/R3K2R","m":"f7f6"},{"f":"r2qkb1r/1p1n2p1/p1n1ppP1/2pp3p/3P1B1P/2NQPP2/PPP1N3/2KR3R","m":"e1c1"}]}];
const CMC_PIECES = {"wK":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHN0eWxlPSJjb2xvci1zY2hlbWU6bGlnaHQgb25seSIgdmlld0JveD0iMCAwIDQ1IDQ1Ij48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2Utd2lkdGg9IjEuNSI+PHBhdGggc3Ryb2tlLWxpbmVqb2luPSJtaXRlciIgZD0iTTIyLjUgMTEuNjNWNk0yMCA4aDUiLz48cGF0aCBmaWxsPSIjZmZmIiBzdHJva2UtbGluZWNhcD0iYnV0dCIgc3Ryb2tlLWxpbmVqb2luPSJtaXRlciIgZD0iTTIyLjUgMjVzNC41LTcuNSAzLTEwLjVjMCAwLTEtMi41LTMtMi41cy0zIDIuNS0zIDIuNWMtMS41IDMgMyAxMC41IDMgMTAuNSIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMS41IDM3YzUuNSAzLjUgMTUuNSAzLjUgMjEgMHYtN3M5LTQuNSA2LTEwLjVjLTQtNi41LTEzLjUtMy41LTE2IDRWMjd2LTMuNWMtMy41LTcuNS0xMy0xMC41LTE2LTQtMyA2IDUgMTAgNSAxMHoiLz48cGF0aCBkPSJNMTEuNSAzMGM1LjUtMyAxNS41LTMgMjEgMG0tMjEgMy41YzUuNS0zIDE1LjUtMyAyMSAwbS0yMSAzLjVjNS41LTMgMTUuNS0zIDIxIDAiLz48L2c+PC9zdmc+","wQ":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHN0eWxlPSJjb2xvci1zY2hlbWU6bGlnaHQgb25seSIgd2lkdGg9IjQ1IiBoZWlnaHQ9IjQ1IiB2aWV3Qm94PSIwIDAgNDUgNDUiPjxnIGZpbGw9IiNmZmYiIGZpbGwtcnVsZT0iZXZlbm9kZCIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHN0cm9rZS13aWR0aD0iMS41Ij48cGF0aCBkPSJNOCAxMmEyIDIgMCAxIDEtNCAwIDIgMiAwIDEgMSA0IDBtMTYuNS00LjVhMiAyIDAgMSAxLTQgMCAyIDIgMCAxIDEgNCAwTTQxIDEyYTIgMiAwIDEgMS00IDAgMiAyIDAgMSAxIDQgME0xNiA4LjVhMiAyIDAgMSAxLTQgMCAyIDIgMCAxIDEgNCAwTTMzIDlhMiAyIDAgMSAxLTQgMCAyIDIgMCAxIDEgNCAwIi8+PHBhdGggc3Ryb2tlLWxpbmVjYXA9ImJ1dHQiIGQ9Ik05IDI2YzguNS0xLjUgMjEtMS41IDI3IDBsMi0xMi03IDExVjExbC01LjUgMTMuNS0zLTE1LTMgMTUtNS41LTE0VjI1TDcgMTR6Ii8+PHBhdGggc3Ryb2tlLWxpbmVjYXA9ImJ1dHQiIGQ9Ik05IDI2YzAgMiAxLjUgMiAyLjUgNCAxIDEuNSAxIDEgLjUgMy41LTEuNSAxLTEuNSAyLjUtMS41IDIuNS0xLjUgMS41LjUgMi41LjUgMi41IDYuNSAxIDE2LjUgMSAyMyAwIDAgMCAxLjUtMSAwLTIuNSAwIDAgLjUtMS41LTEtMi41LS41LTIuNS0uNS0yIC41LTMuNSAxLTIgMi41LTIgMi41LTQtOC41LTEuNS0xOC41LTEuNS0yNyAweiIvPjxwYXRoIGZpbGw9Im5vbmUiIGQ9Ik0xMS41IDMwYzMuNS0xIDE4LjUtMSAyMiAwTTEyIDMzLjVjNi0xIDE1LTEgMjEgMCIvPjwvZz48L3N2Zz4=","wR":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHN0eWxlPSJjb2xvci1zY2hlbWU6bGlnaHQgb25seSIgd2lkdGg9IjQ1IiBoZWlnaHQ9IjQ1IiB2aWV3Qm94PSIwIDAgNDUgNDUiPjxnIGZpbGw9IiNmZmYiIGZpbGwtcnVsZT0iZXZlbm9kZCIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHN0cm9rZS13aWR0aD0iMS41Ij48cGF0aCBzdHJva2UtbGluZWNhcD0iYnV0dCIgZD0iTTkgMzloMjd2LTNIOXptMy0zdi00aDIxdjR6bS0xLTIyVjloNHYyaDVWOWg1djJoNVY5aDR2NSIvPjxwYXRoIGQ9Im0zNCAxNC0zIDNIMTRsLTMtMyIvPjxwYXRoIHN0cm9rZS1saW5lY2FwPSJidXR0IiBzdHJva2UtbGluZWpvaW49Im1pdGVyIiBkPSJNMzEgMTd2MTIuNUgxNFYxNyIvPjxwYXRoIGQ9Im0zMSAyOS41IDEuNSAyLjVoLTIwbDEuNS0yLjUiLz48cGF0aCBmaWxsPSJub25lIiBzdHJva2UtbGluZWpvaW49Im1pdGVyIiBkPSJNMTEgMTRoMjMiLz48L2c+PC9zdmc+","wB":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHN0eWxlPSJjb2xvci1zY2hlbWU6bGlnaHQgb25seSIgd2lkdGg9IjQ1IiBoZWlnaHQ9IjQ1IiB2aWV3Qm94PSIwIDAgNDUgNDUiPjxnIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHN0cm9rZS13aWR0aD0iMS41Ij48ZyBmaWxsPSIjZmZmIiBzdHJva2UtbGluZWNhcD0iYnV0dCI+PHBhdGggZD0iTTkgMzZjMy4zOS0uOTcgMTAuMTEuNDMgMTMuNS0yIDMuMzkgMi40MyAxMC4xMSAxLjAzIDEzLjUgMiAwIDAgMS42NS41NCAzIDItLjY4Ljk3LTEuNjUuOTktMyAuNS0zLjM5LS45Ny0xMC4xMS40Ni0xMy41LTEtMy4zOSAxLjQ2LTEwLjExLjAzLTEzLjUgMS0xLjM1LjQ5LTIuMzIuNDctMy0uNSAxLjM1LTEuOTQgMy0yIDMtMnoiLz48cGF0aCBkPSJNMTUgMzJjMi41IDIuNSAxMi41IDIuNSAxNSAwIC41LTEuNSAwLTIgMC0yIDAtMi41LTIuNS00LTIuNS00IDUuNS0xLjUgNi0xMS41LTUtMTUuNS0xMSA0LTEwLjUgMTQtNSAxNS41IDAgMC0yLjUgMS41LTIuNSA0IDAgMC0uNS41IDAgMnoiLz48cGF0aCBkPSJNMjUgOGEyLjUgMi41IDAgMSAxLTUgMCAyLjUgMi41IDAgMSAxIDUgMHoiLz48L2c+PHBhdGggc3Ryb2tlLWxpbmVqb2luPSJtaXRlciIgZD0iTTE3LjUgMjZoMTBNMTUgMzBoMTVtLTcuNS0xNC41djVNMjAgMThoNSIvPjwvZz48L3N2Zz4=","wN":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHN0eWxlPSJjb2xvci1zY2hlbWU6bGlnaHQgb25seSIgd2lkdGg9IjQ1IiBoZWlnaHQ9IjQ1IiB2aWV3Qm94PSIwIDAgNDUgNDUiPjxnIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHN0cm9rZS13aWR0aD0iMS41Ij48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMjIgMTBjMTAuNSAxIDE2LjUgOCAxNiAyOUgxNWMwLTkgMTAtNi41IDgtMjEiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMjQgMThjLjM4IDIuOTEtNS41NSA3LjM3LTggOS0zIDItMi44MiA0LjM0LTUgNC0xLjA0Mi0uOTQgMS40MS0zLjA0IDAtMy0xIDAgLjE5IDEuMjMtMSAyLTEgMC00LjAwMyAxLTQtNCAwLTIgNi0xMiA2LTEyczEuODktMS45IDItMy41Yy0uNzMtLjk5NC0uNS0yLS41LTMgMS0xIDMgMi41IDMgMi41aDJzLjc4LTEuOTkyIDIuNS0zYzEgMCAxIDMgMSAzIi8+PHBhdGggZmlsbD0iIzAwMCIgZD0iTTkuNSAyNS41YS41LjUgMCAxIDEtMSAwIC41LjUgMCAxIDEgMSAwbTUuNDMzLTkuNzVhLjUgMS41IDMwIDEgMS0uODY2LS41LjUgMS41IDMwIDEgMSAuODY2LjUiLz48L2c+PC9zdmc+","wP":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHN0eWxlPSJjb2xvci1zY2hlbWU6bGlnaHQgb25seSIgd2lkdGg9IjQ1IiBoZWlnaHQ9IjQ1IiB2aWV3Qm94PSIwIDAgNDUgNDUiPjxwYXRoIGZpbGw9IiNmZmYiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2Utd2lkdGg9IjEuNSIgZD0iTTIyLjUgOWMtMi4yMSAwLTQgMS43OS00IDQgMCAuODkuMjkgMS43MS43OCAyLjM4QzE3LjMzIDE2LjUgMTYgMTguNTkgMTYgMjFjMCAyLjAzLjk0IDMuODQgMi40MSA1LjAzLTMgMS4wNi03LjQxIDUuNTUtNy40MSAxMy40N2gyM2MwLTcuOTItNC40MS0xMi40MS03LjQxLTEzLjQ3IDEuNDctMS4xOSAyLjQxLTMgMi40MS01LjAzIDAtMi40MS0xLjMzLTQuNS0zLjI4LTUuNjIuNDktLjY3Ljc4LTEuNDkuNzgtMi4zOCAwLTIuMjEtMS43OS00LTQtNHoiLz48L3N2Zz4=","bK":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHN0eWxlPSJjb2xvci1zY2hlbWU6bGlnaHQgb25seSIgdmlld0JveD0iMCAwIDQ1IDQ1Ij48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2Utd2lkdGg9IjEuNSI+PHBhdGggc3Ryb2tlLWxpbmVqb2luPSJtaXRlciIgZD0iTTIyLjUgMTEuNlY2Ii8+PHBhdGggZmlsbD0iIzAwMCIgc3Ryb2tlLWxpbmVjYXA9ImJ1dHQiIHN0cm9rZS1saW5lam9pbj0ibWl0ZXIiIGQ9Ik0yMi41IDI1czQuNS03LjUgMy0xMC41YzAgMC0xLTIuNS0zLTIuNXMtMyAyLjUtMyAyLjVjLTEuNSAzIDMgMTAuNSAzIDEwLjUiLz48cGF0aCBmaWxsPSIjMDAwIiBkPSJNMTEuNSAzN2EyMi4zIDIyLjMgMCAwIDAgMjEgMHYtN3M5LTQuNSA2LTEwLjVjLTQtNi41LTEzLjUtMy41LTE2IDRWMjd2LTMuNWMtMy41LTcuNS0xMy0xMC41LTE2LTQtMyA2IDUgMTAgNSAxMHoiLz48cGF0aCBzdHJva2UtbGluZWpvaW49Im1pdGVyIiBkPSJNMjAgOGg1Ii8+PHBhdGggc3Ryb2tlPSIjZWNlY2VjIiBkPSJNMzIgMjkuNXM4LjUtNCA2LTkuN0MzNC4xIDE0IDI1IDE4IDIyLjUgMjQuNnYyLjEtMi4xQzIwIDE4IDkuOSAxNCA3IDE5LjljLTIuNSA1LjYgNC44IDkgNC44IDkiLz48cGF0aCBzdHJva2U9IiNlY2VjZWMiIGQ9Ik0xMS41IDMwYzUuNS0zIDE1LjUtMyAyMSAwbS0yMSAzLjVjNS41LTMgMTUuNS0zIDIxIDBtLTIxIDMuNWM1LjUtMyAxNS41LTMgMjEgMCIvPjwvZz48L3N2Zz4=","bQ":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHN0eWxlPSJjb2xvci1zY2hlbWU6bGlnaHQgb25seSIgd2lkdGg9IjQ1IiBoZWlnaHQ9IjQ1IiB2aWV3Qm94PSIwIDAgNDUgNDUiPjxnIGZpbGwtcnVsZT0iZXZlbm9kZCIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHN0cm9rZS13aWR0aD0iMS41Ij48ZyBzdHJva2U9Im5vbmUiPjxjaXJjbGUgY3g9IjYiIGN5PSIxMiIgcj0iMi43NSIvPjxjaXJjbGUgY3g9IjE0IiBjeT0iOSIgcj0iMi43NSIvPjxjaXJjbGUgY3g9IjIyLjUiIGN5PSI4IiByPSIyLjc1Ii8+PGNpcmNsZSBjeD0iMzEiIGN5PSI5IiByPSIyLjc1Ii8+PGNpcmNsZSBjeD0iMzkiIGN5PSIxMiIgcj0iMi43NSIvPjwvZz48cGF0aCBzdHJva2UtbGluZWNhcD0iYnV0dCIgZD0iTTkgMjZjOC41LTEuNSAyMS0xLjUgMjcgMGwyLjUtMTIuNUwzMSAyNWwtLjMtMTQuMS01LjIgMTMuNi0zLTE0LjUtMyAxNC41LTUuMi0xMy42TDE0IDI1IDYuNSAxMy41eiIvPjxwYXRoIHN0cm9rZS1saW5lY2FwPSJidXR0IiBkPSJNOSAyNmMwIDIgMS41IDIgMi41IDQgMSAxLjUgMSAxIC41IDMuNS0xLjUgMS0xLjUgMi41LTEuNSAyLjUtMS41IDEuNS41IDIuNS41IDIuNSA2LjUgMSAxNi41IDEgMjMgMCAwIDAgMS41LTEgMC0yLjUgMCAwIC41LTEuNS0xLTIuNS0uNS0yLjUtLjUtMiAuNS0zLjUgMS0yIDIuNS0yIDIuNS00LTguNS0xLjUtMTguNS0xLjUtMjcgMHoiLz48cGF0aCBmaWxsPSJub25lIiBzdHJva2UtbGluZWNhcD0iYnV0dCIgZD0iTTExIDM4LjVhMzUgMzUgMSAwIDAgMjMgMCIvPjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2VjZWNlYyIgZD0iTTExIDI5YTM1IDM1IDEgMCAxIDIzIDBtLTIxLjUgMi41aDIwbS0yMSAzYTM1IDM1IDEgMCAwIDIyIDBtLTIzIDNhMzUgMzUgMSAwIDAgMjQgMCIvPjwvZz48L3N2Zz4=","bR":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHN0eWxlPSJjb2xvci1zY2hlbWU6bGlnaHQgb25seSIgd2lkdGg9IjQ1IiBoZWlnaHQ9IjQ1IiB2aWV3Qm94PSIwIDAgNDUgNDUiPjxnIGZpbGwtcnVsZT0iZXZlbm9kZCIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHN0cm9rZS13aWR0aD0iMS41Ij48cGF0aCBzdHJva2UtbGluZWNhcD0iYnV0dCIgZD0iTTkgMzloMjd2LTNIOXptMy41LTcgMS41LTIuNWgxN2wxLjUgMi41em0tLjUgNHYtNGgyMXY0eiIvPjxwYXRoIHN0cm9rZS1saW5lY2FwPSJidXR0IiBzdHJva2UtbGluZWpvaW49Im1pdGVyIiBkPSJNMTQgMjkuNXYtMTNoMTd2MTN6Ii8+PHBhdGggc3Ryb2tlLWxpbmVjYXA9ImJ1dHQiIGQ9Ik0xNCAxNi41IDExIDE0aDIzbC0zIDIuNXpNMTEgMTRWOWg0djJoNVY5aDV2Mmg1VjloNHY1eiIvPjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2VjZWNlYyIgc3Ryb2tlLWxpbmVqb2luPSJtaXRlciIgc3Ryb2tlLXdpZHRoPSIxIiBkPSJNMTIgMzUuNWgyMW0tMjAtNGgxOW0tMTgtMmgxN20tMTctMTNoMTdNMTEgMTRoMjMiLz48L2c+PC9zdmc+","bB":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHN0eWxlPSJjb2xvci1zY2hlbWU6bGlnaHQgb25seSIgd2lkdGg9IjQ1IiBoZWlnaHQ9IjQ1IiB2aWV3Qm94PSIwIDAgNDUgNDUiPjxnIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHN0cm9rZS13aWR0aD0iMS41Ij48ZyBmaWxsPSIjMDAwIiBzdHJva2UtbGluZWNhcD0iYnV0dCI+PHBhdGggZD0iTTkgMzZjMy40LTEgMTAuMS40IDEzLjUtMiAzLjQgMi40IDEwLjEgMSAxMy41IDIgMCAwIDEuNi41IDMgMi0uNyAxLTEuNiAxLTMgLjUtMy40LTEtMTAuMS41LTEzLjUtMS0zLjQgMS41LTEwLjEgMC0xMy41IDEtMS40LjUtMi4zLjUtMy0uNSAxLjQtMiAzLTIgMy0yeiIvPjxwYXRoIGQ9Ik0xNSAzMmMyLjUgMi41IDEyLjUgMi41IDE1IDAgLjUtMS41IDAtMiAwLTIgMC0yLjUtMi41LTQtMi41LTQgNS41LTEuNSA2LTExLjUtNS0xNS41LTExIDQtMTAuNSAxNC01IDE1LjUgMCAwLTIuNSAxLjUtMi41IDQgMCAwLS41LjUgMCAyeiIvPjxwYXRoIGQ9Ik0yNSA4YTIuNSAyLjUgMCAxIDEtNSAwIDIuNSAyLjUgMCAxIDEgNSAweiIvPjwvZz48cGF0aCBzdHJva2U9IiNlY2VjZWMiIHN0cm9rZS1saW5lam9pbj0ibWl0ZXIiIGQ9Ik0xNy41IDI2aDEwTTE1IDMwaDE1bS03LjUtMTQuNXY1TTIwIDE4aDUiLz48L2c+PC9zdmc+","bN":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHN0eWxlPSJjb2xvci1zY2hlbWU6bGlnaHQgb25seSIgd2lkdGg9IjQ1IiBoZWlnaHQ9IjQ1IiB2aWV3Qm94PSIwIDAgNDUgNDUiPjxnIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHN0cm9rZS13aWR0aD0iMS41Ij48cGF0aCBmaWxsPSIjMDAwIiBkPSJNMjIgMTBjMTAuNSAxIDE2LjUgOCAxNiAyOUgxNWMwLTkgMTAtNi41IDgtMjEiLz48cGF0aCBmaWxsPSIjMDAwIiBkPSJNMjQgMThjLjM4IDIuOTEtNS41NSA3LjM3LTggOS0zIDItMi44MiA0LjM0LTUgNC0xLjA0LS45NCAxLjQxLTMuMDQgMC0zLTEgMCAuMTkgMS4yMy0xIDItMSAwLTQgMS00LTQgMC0yIDYtMTIgNi0xMnMxLjg5LTEuOSAyLTMuNWMtLjczLTEtLjUtMi0uNS0zIDEtMSAzIDIuNSAzIDIuNWgycy43OC0yIDIuNS0zYzEgMCAxIDMgMSAzIi8+PHBhdGggZmlsbD0iI2VjZWNlYyIgc3Ryb2tlPSIjZWNlY2VjIiBkPSJNOS41IDI1LjVhLjUuNSAwIDEgMS0xIDAgLjUuNSAwIDEgMSAxIDBtNS40My05Ljc1YS41IDEuNSAzMCAxIDEtLjg2LS41LjUgMS41IDMwIDEgMSAuODYuNSIvPjxwYXRoIGZpbGw9IiNlY2VjZWMiIHN0cm9rZT0ibm9uZSIgZD0ibTI0LjU1IDEwLjQtLjQ1IDEuNDUuNS4xNWMzLjE1IDEgNS42NSAyLjQ5IDcuOSA2Ljc1UzM1Ljc1IDI5LjA2IDM1LjI1IDM5bC0uMDUuNWgyLjI1bC4wNS0uNWMuNS0xMC4wNi0uODgtMTYuODUtMy4yNS0yMS4zNHMtNS43OS02LjY0LTkuMTktNy4xNnoiLz48L2c+PC9zdmc+","bP":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHN0eWxlPSJjb2xvci1zY2hlbWU6bGlnaHQgb25seSIgd2lkdGg9IjQ1IiBoZWlnaHQ9IjQ1IiB2aWV3Qm94PSIwIDAgNDUgNDUiPjxwYXRoIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2Utd2lkdGg9IjEuNSIgZD0iTTIyLjUgOWE0IDQgMCAwIDAtMy4yMiA2LjM4IDYuNDggNi40OCAwIDAgMC0uODcgMTAuNjVjLTMgMS4wNi03LjQxIDUuNTUtNy40MSAxMy40N2gyM2MwLTcuOTItNC40MS0xMi40MS03LjQxLTEzLjQ3YTYuNDYgNi40NiAwIDAgMC0uODctMTAuNjVBNC4wMSA0LjAxIDAgMCAwIDIyLjUgOXoiLz48L3N2Zz4="};

const CMC_ICONS = ["○", "△", "□", "🦑", "🍬", "🪆"];

function cmcLoad(key, fallback) {
  try {
    const v = localStorage.getItem("cmc_" + key);
    return v === null ? fallback : JSON.parse(v);
  } catch (e) {
    return fallback;
  }
}

function cmcSave(key, value) {
  try {
    localStorage.setItem("cmc_" + key, JSON.stringify(value));
  } catch (e) {}
}

function cmcEsc(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}


let showSuggestions = cmcLoad("showMoves", true);
let currentYourMoveText = "";
let currentOpponentMoveText = "";


// ---------- shadow root (isolated from Lichess CSS) ----------

const cmcHost = document.createElement("div");
cmcHost.id = "chess-move-coach-root";
cmcHost.style.cssText = "all: initial;";
const cmcShadow = cmcHost.attachShadow({ mode: "open" });

function cmcById(id) {
  return cmcShadow.getElementById(id);
}

const CMC_CSS = `
  :host { all: initial; }
  * { box-sizing: border-box; }

  .root {
    /* defaults (= Midnight); the real values are set from the chosen theme */
    --ink: #e6edf5; --bg1: #1f2a38; --bg2: #131a24;
    --accent: #5aa9ff; --onAccent: #04121f; --accent2: #7ee0c3; --onAccent2: #06201a;
    --gold: #ffd479; --onGold: #2a1d00; --lt: #dee3e6; --dk: #8ca2ad;
    --hl: rgba(90,169,255,.45); --star: rgba(255,255,255,.28); --gp: 22%;
    --radius: 14px; --font: "Trebuchet MS", "Segoe UI", system-ui, sans-serif;
    --tls: 2px; --ttt: uppercase; --bs: 360px;

    --mono: ui-monospace, "Cascadia Mono", Consolas, monospace;
    --line: color-mix(in srgb, var(--ink) 16%, transparent);
    --card: color-mix(in srgb, var(--ink) 7%, transparent);
    --mut: color-mix(in srgb, var(--ink) 62%, var(--bg1));
    --btn-bg: color-mix(in srgb, var(--ink) 11%, var(--bg1));
    --btn-bd: color-mix(in srgb, var(--ink) 24%, var(--bg1));
    --btn-hv: color-mix(in srgb, var(--ink) 19%, var(--bg1));
    --btn-sh: color-mix(in srgb, #000 45%, var(--bg1));
    --input-bg: color-mix(in srgb, #000 26%, var(--bg1));
    --glow: color-mix(in srgb, var(--accent) var(--gp), transparent);
    --glow2: color-mix(in srgb, var(--accent2) var(--gp), transparent);
    --r2: calc(var(--radius) * .6);

    font-family: var(--font); font-size: 14px; color: var(--ink);
  }

  button, input, select { font-family: inherit; font-size: 13px; color: var(--ink); }

  /* launcher */
  .launcher {
    position: fixed; top: 10px; right: 10px; z-index: 2147483646;
    display: flex; align-items: center; gap: 6px; height: 38px; padding: 0 12px 0 8px;
    border-radius: 19px; border: 2px solid var(--accent);
    background: linear-gradient(160deg, color-mix(in srgb, var(--ink) 14%, var(--bg1)), var(--bg2)); color: var(--ink);
    font: 700 13px var(--mono); letter-spacing: .5px;
    cursor: pointer; box-shadow: 0 0 14px var(--glow), 0 3px 0 var(--bg2);
  }
  .launcher:hover { filter: brightness(1.12); }
  .launcher { user-select: none; -webkit-user-select: none; }
  .launcher img { pointer-events: none; -webkit-user-drag: none; width: 24px; height: 24px; filter: drop-shadow(0 0 4px var(--glow)); }

  /* panel */
  .panel {
    position: fixed; top: 56px; right: 10px; z-index: 2147483646; display: none;
    width: calc(var(--bs) + 40px); max-width: calc(100vw - 20px); max-height: calc(100vh - 68px);
    overflow-y: auto; overflow-x: hidden; padding: 14px 16px 16px; border-radius: var(--radius);
    border: 1px solid var(--line);
    background:
      radial-gradient(1.5px 1.5px at 20px 30px, var(--star) 50%, transparent 52%),
      radial-gradient(1px 1px at 120px 70px, var(--star) 50%, transparent 52%),
      radial-gradient(1.5px 1.5px at 210px 20px, var(--star) 50%, transparent 52%),
      radial-gradient(1px 1px at 300px 90px, var(--star) 50%, transparent 52%),
      linear-gradient(160deg, var(--bg1) 0%, var(--bg2) 75%);
    background-size: 340px 160px, 340px 160px, 340px 160px, 340px 160px, 100% 100%;
    box-shadow: 0 0 0 2px var(--bg2), 0 14px 40px rgba(0,0,0,.55), 0 0 34px var(--glow);
    scrollbar-width: thin; scrollbar-color: var(--btn-bd) transparent;
  }
  .panel.open { display: block; }
  .head-btns { display: flex; gap: 4px; }
  #cmc-flash { display: none; margin-top: 8px; padding: 6px 10px; border-radius: var(--r2); background: var(--card);
    border: 1px solid var(--line); font-size: 12px; text-align: center; }
  .root.pip .launcher { display: none; }
  .root.pip .panel { position: static !important; display: block; width: 100%; max-width: none; max-height: none !important;
    height: 100vh; border-radius: 0; border: none; box-shadow: none; cursor: default; }
  .root.pip .frame { width: 100%; max-width: 640px; }
  .panel { cursor: grab; user-select: none; -webkit-user-select: none; }
  .panel input { user-select: text; -webkit-user-select: text; }
  .panel.dragging, .launcher.dragging { cursor: grabbing; }
  .launcher { touch-action: none; }

  .head { display: flex; justify-content: space-between; align-items: center; }
  .title { font: 700 13px var(--mono); letter-spacing: var(--tls); text-transform: var(--ttt);
    color: var(--accent2); text-shadow: 0 0 8px var(--glow2); }
  .title b { color: var(--accent); text-shadow: 0 0 8px var(--glow); }
  .icon-btn { width: 28px; height: 28px; border-radius: var(--r2); border: 1px solid var(--line);
    background: var(--card); cursor: pointer; line-height: 1; padding: 0; }
  .icon-btn:hover { background: var(--btn-hv); }

  #cmc-match-line { display: none; margin-top: 10px; padding: 7px 10px; border-radius: var(--r2);
    background: var(--card); border: 1px solid var(--line); text-align: center; font: 700 13px var(--mono); }
  #cmc-match-line .sc { color: var(--gold); padding: 0 6px; }

  .tabs { display: flex; gap: 3px; margin: 12px 0; padding: 4px; border-radius: var(--r2);
    background: color-mix(in srgb, var(--ink) 9%, transparent); border: 1px solid var(--line); }
  .tabs button { flex: 1; padding: 7px 0; border: none; border-radius: calc(var(--r2) * .8); background: transparent;
    color: var(--mut); cursor: pointer; font-weight: 700; letter-spacing: .2px; }
  .tabs button:hover { color: var(--ink); }
  .tabs button.on { background: linear-gradient(135deg, var(--accent), color-mix(in srgb, var(--accent) 72%, #000));
    color: var(--onAccent); box-shadow: 0 0 12px var(--glow); }

  .tab { display: none; }
  .tab.on { display: block; }

  .btn { padding: 8px 12px; border-radius: var(--r2); border: 2px solid var(--btn-bd); background: var(--btn-bg);
    cursor: pointer; font-weight: 700; box-shadow: 0 3px 0 var(--btn-sh); }
  .btn:hover { background: var(--btn-hv); }
  .btn:active { transform: translateY(2px); box-shadow: 0 1px 0 var(--btn-sh); }
  .btn:disabled { opacity: .35; cursor: default; transform: none; box-shadow: 0 3px 0 var(--btn-sh); }
  .btn.primary { background: linear-gradient(135deg, var(--accent), color-mix(in srgb, var(--accent) 72%, #000));
    border-color: color-mix(in srgb, var(--accent) 70%, #fff); color: var(--onAccent); }
  .btn.teal { background: linear-gradient(135deg, var(--accent2), color-mix(in srgb, var(--accent2) 72%, #000));
    border-color: color-mix(in srgb, var(--accent2) 70%, #fff); color: var(--onAccent2); }
  .btn.wide { width: 100%; }

  .sub { font-size: 12px; color: var(--mut); }
  .sub b { color: var(--ink); }

  /* coach tab */
  .row { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
  .mode { font: 700 11px var(--mono); letter-spacing: 1.5px; text-transform: uppercase; color: var(--mut); }
  #coach-status { margin-top: 10px; font-size: 13px; color: var(--mut); }
  #coach-fen { margin-top: 6px; font: 10px var(--mono); color: var(--mut); opacity: .8; word-break: break-all; }
  .moves-card { margin-top: 12px; display: grid; gap: 8px; }
  #coach-your-move, #coach-opponent-move { padding: 10px 12px; border-radius: var(--r2); font-size: 14px;
    min-height: 40px; background: var(--card); border: 1px solid var(--line); }
  #coach-your-move { border-left: 4px solid var(--accent); }
  #coach-opponent-move { border-left: 4px solid var(--accent2); }

  /* opening tab */
  .seg { display: inline-flex; padding: 3px; border-radius: var(--r2); background: color-mix(in srgb, var(--ink) 9%, transparent);
    border: 1px solid var(--line); }
  .seg button { border: none; background: transparent; color: var(--mut); padding: 4px 12px; border-radius: calc(var(--r2) * .75);
    cursor: pointer; font-weight: 700; }
  .seg button.on { background: var(--accent2); color: var(--onAccent2); }
  .book { margin-top: 10px; padding: 10px; border-radius: var(--r2); background: color-mix(in srgb, var(--ink) 7%, transparent); border: 1px solid color-mix(in srgb, var(--accent) 35%, transparent); }
  .book .bt { font: 700 12px var(--font); color: var(--ink); margin-bottom: 6px; }
  .book .bm { font: 700 12px var(--font); color: var(--gold); margin: 6px 0 3px; }
  .book .bq { font: 12px var(--font); color: var(--mut); }
  .book button.bo { display: inline-block; margin: 2px 4px 2px 0; padding: 4px 9px; border-radius: 999px; border: 1px solid color-mix(in srgb, var(--accent2) 55%, transparent);
    background: color-mix(in srgb, var(--accent2) 16%, transparent); color: var(--ink); font: 600 12px var(--font); cursor: pointer; }
  .book button.bo:hover { background: color-mix(in srgb, var(--accent2) 32%, transparent); }
  .book button.bo.g { border-color: color-mix(in srgb, var(--gold) 60%, transparent); }
  .opnote { font: 12px/1.35 var(--font); color: var(--mut); margin: -4px 0 8px; }
  .opname { font: 800 19px var(--font); margin: 12px 0 10px; color: var(--ink); text-shadow: 0 0 14px var(--glow); }

  .frame { width: var(--bs); max-width: 100%; margin: 0 auto; padding: 6px; border-radius: var(--r2);
    background: linear-gradient(145deg, color-mix(in srgb, var(--ink) 16%, var(--bg1)), var(--bg2));
    box-shadow: 0 0 0 2px var(--bg2), 0 0 22px var(--glow2); }
  .board { display: grid; grid-template-columns: repeat(8, 1fr); grid-template-rows: repeat(8, 1fr);
    width: 100%; aspect-ratio: 1 / 1; border-radius: calc(var(--r2) * .5); overflow: hidden; }
  .sq { position: relative; min-width: 0; min-height: 0; }
  .sq.l { background: var(--lt); }
  .sq.d { background: var(--dk); }
  .sq.hl::after { content: ""; position: absolute; inset: 0; background: var(--hl); }
  .sq img { position: absolute; inset: 4%; width: 92%; height: 92%; z-index: 1; user-select: none;
    -webkit-user-drag: none; pointer-events: none; }
  .sq .co { position: absolute; z-index: 2; font: 700 9px var(--mono); opacity: .8; pointer-events: none; }
  .sq .rk { top: 2px; left: 3px; } .sq .fl { bottom: 1px; right: 3px; }
  .sq.l .co { color: var(--dk); } .sq.d .co { color: var(--lt); }

  .ctrl { display: flex; align-items: center; gap: 6px; margin: 12px 0 8px; }
  .ctrl .nav { width: 34px; height: 32px; border-radius: calc(var(--r2) * .8); border: 2px solid var(--btn-bd); background: var(--btn-bg);
    cursor: pointer; font-weight: 800; padding: 0; box-shadow: 0 2px 0 var(--btn-sh); }
  .ctrl .nav:hover { background: var(--btn-hv); }
  .ctrl .nav:active { transform: translateY(2px); box-shadow: none; }
  .ctrl input[type=range] { flex: 1; min-width: 0; accent-color: var(--accent); }

  #cmc-opmoves { display: flex; flex-wrap: wrap; gap: 1px 3px; margin: 2px 0 10px; font: 10px/1.5 var(--mono); }
  #cmc-opmoves.hidden { display: none; }
  #cmc-opmoves span { padding: 0 3px; border-radius: 4px; color: var(--mut); }
  #cmc-opmoves .fut { color: var(--mut); opacity: .4; }
  #cmc-opmoves .cur { background: var(--gold); color: var(--onGold); font-weight: 800; opacity: 1; }
  .botrow { display: flex; gap: 8px; margin-top: 10px; }
  .botrow .btn { flex: 1; }
  .botrow .btn.small { flex: 0 0 auto; padding: 8px 10px; font-size: 12px; }
  .idea { font-size: 13px; line-height: 1.45; color: var(--ink); padding: 10px 12px; margin-bottom: 12px;
    border-radius: var(--r2); background: var(--card); border: 1px solid var(--line); }

  /* score tab */
  .field { display: grid; gap: 6px; margin: 10px 0; }
  .field label { font: 700 11px var(--mono); letter-spacing: 1.5px; text-transform: uppercase; display: flex; justify-content: space-between; }
  .field.p1 label { color: var(--accent); } .field.p2 label { color: var(--accent2); }
  .field input[type=text], .field select { width: 100%; padding: 9px 11px; border-radius: var(--r2); border: 2px solid var(--btn-bd);
    background: var(--input-bg); outline: none; }
  .field input[type=text]:focus, .field select:focus { border-color: var(--accent2); }
  .field input::placeholder { color: var(--mut); opacity: .7; }
  .field input[type=range] { width: 100%; accent-color: var(--accent); }
  .picker { display: flex; gap: 6px; flex-wrap: wrap; }
  .picker button { width: 38px; height: 38px; border-radius: var(--r2); border: 2px solid var(--btn-bd); background: var(--input-bg);
    cursor: pointer; font-size: 19px; line-height: 1; padding: 0; }
  .prow { display: flex; gap: 8px; align-items: center; }
  .prow input[type=text] { flex: 1; min-width: 0; }
  .symbtn { width: 44px; height: 44px; flex: none; border-radius: var(--r2); border: 2px solid var(--btn-bd);
    background: var(--btn-bg); cursor: pointer; font-size: 22px; line-height: 1; padding: 0; box-shadow: 0 3px 0 var(--btn-sh); }
  .field.p1 .symbtn { border-color: var(--accent); }
  .field.p2 .symbtn { border-color: var(--accent2); }
  .symbtn:hover { background: var(--btn-hv); }
  .picker button:hover { border-color: var(--ink); }
  .picker button.on { border-color: var(--gold); background: var(--btn-bg); box-shadow: 0 0 10px var(--glow); }

  .bestof { text-align: center; margin-top: 4px; }
  .score { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 12px 0; }
  .pl { text-align: center; padding: 12px 6px 10px; border-radius: var(--radius); border: 2px solid var(--line); background: var(--card); }
  .pl .sym { font-size: 30px; line-height: 1.1; }
  .pl .nm { font-weight: 800; font-size: 14px; margin: 4px 0 2px; word-break: break-word; }
  .pl .pt { font: 800 46px var(--mono); line-height: 1.1; }
  .pl .tag { font: 700 10px var(--mono); letter-spacing: 1.5px; min-height: 14px; }
  .pl.a .pt { color: var(--accent); } .pl.b .pt { color: var(--accent2); }
  .pl.playing.a { border-color: var(--accent); box-shadow: 0 0 16px var(--glow); }
  .pl.playing.b { border-color: var(--accent2); box-shadow: 0 0 16px var(--glow2); }
  .pl.playing .tag { color: var(--gold); }
  .btns { display: grid; gap: 8px; margin: 8px 0; }
  .btns .btn { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .btns.two { grid-template-columns: 1fr 1fr; }
  .btns.three { grid-template-columns: 1fr 1fr 1fr; }
  .win { text-align: center; font-weight: 800; font-size: 16px; margin: 10px 0; padding: 12px; border-radius: var(--r2);
    background: color-mix(in srgb, var(--gold) 22%, var(--bg1)); border: 2px solid var(--gold); color: var(--ink);
    box-shadow: 0 0 20px color-mix(in srgb, var(--gold) 30%, transparent); }

  /* look tab */
  .gh { font: 700 11px var(--mono); letter-spacing: 1.5px; text-transform: uppercase; color: var(--mut); margin: 12px 0 6px; }
  .themes { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin: 8px 0 12px; }
  .tile { display: flex; align-items: center; gap: 8px; padding: 8px; border-radius: var(--r2); border: 2px solid var(--line);
    background: var(--card); cursor: pointer; text-align: left; font-weight: 700; font-size: 12px; }
  .tile:hover { border-color: var(--btn-bd); }
  .tile.on { border-color: var(--accent); box-shadow: 0 0 12px var(--glow); }
  .sw { display: grid; grid-template-columns: 1fr 1fr; width: 30px; height: 30px; border-radius: 7px; overflow: hidden; flex: none; }
  .sw i { display: block; }
  .prev { display: grid; grid-template-columns: repeat(8, 1fr); width: 100%; margin: 4px 0 12px; border-radius: 8px; overflow: hidden;
    border: 2px solid var(--bg2); }
  .prev .sq { aspect-ratio: 1 / 1; }
  .crow { display: flex; justify-content: space-between; align-items: center; margin: 6px 0; font-size: 13px; }
  input[type=color] { width: 44px; height: 28px; border: 2px solid var(--btn-bd); border-radius: 8px; background: none; padding: 0; cursor: pointer; }
  .chk { display: flex; align-items: center; gap: 8px; margin: 10px 0; font-size: 13px; cursor: pointer; }
  .chk input { accent-color: var(--accent); width: 16px; height: 16px; }
  .presets { display: flex; gap: 6px; }
  .presets .btn { flex: 1; padding: 5px 0; font-size: 12px; }
`;

const cmcStyle = document.createElement("style");
cmcStyle.textContent = CMC_CSS;
cmcShadow.appendChild(cmcStyle);

const cmcRoot = document.createElement("div");
cmcRoot.className = "root";
cmcShadow.appendChild(cmcRoot);

cmcRoot.innerHTML = `
  <button class="launcher" id="cmc-launcher" type="button" title="Chess Move Coach">
    <img src="${CMC_PIECES.wN}" alt="" draggable="false">
    <span id="cmc-launcher-text">COACH</span>
  </button>

  <div class="panel" id="cmc-panel">
    <div class="head">
      <div class="title">Chess <b>Move</b> Coach</div>
      <div class="head-btns">
        <button class="icon-btn" id="cmc-pop" type="button" title="Pop out into a floating window">⧉</button>
        <button class="icon-btn" id="cmc-close" type="button" title="Close">✕</button>
      </div>
    </div>
    <div id="cmc-flash"></div>

    <div id="cmc-match-line"></div>

    <div class="tabs">
      <button type="button" data-tab="coach">Coach</button>
      <button type="button" data-tab="opening">Opening</button>
      <button type="button" data-tab="score">Score</button>
      <button type="button" data-tab="look">Look</button>
    </div>

    <div class="tab" id="cmc-tab-coach">
      <div class="row">
        <span class="mode">Training mode</span>
        <button id="coach-toggle-btn" class="btn" type="button">Hide moves</button>
      </div>
      <div id="coach-status">Checking game...</div>
      <div id="coach-fen"></div>
      <div id="cmc-book"></div>
      <div class="moves-card">
        <div id="coach-your-move"></div>
        <div id="coach-opponent-move"></div>
      </div>
    </div>

    <div class="tab" id="cmc-tab-opening"></div>
    <div class="tab" id="cmc-tab-score"></div>
    <div class="tab" id="cmc-tab-look"></div>
  </div>
`;

document.body.appendChild(cmcHost);

const launcher = cmcById("cmc-launcher");
const coach = cmcById("cmc-panel");


let panelOpen = cmcLoad("open", false);
let currentTab = cmcLoad("tab", "coach");

function applyPanelState() {
  coach.classList.toggle("open", panelOpen);

  coach.querySelectorAll(".tabs button").forEach(function (btn) {
    btn.classList.toggle("on", btn.getAttribute("data-tab") === currentTab);
  });

  coach.querySelectorAll(".tab").forEach(function (tab) {
    tab.classList.toggle("on", tab.id === "cmc-tab-" + currentTab);
  });
}

function setPanelOpen(value) {
  panelOpen = value;
  cmcSave("open", panelOpen);

  if (panelOpen && currentTab === "opening") {
    renderOpeningTab();
  }

  applyPanelState();
  cmcApplyPos();
}

function setTab(name) {
  currentTab = name;
  cmcSave("tab", name);

  if (name === "opening") renderOpeningTab();
  if (name === "score") renderScoreTab();
  if (name === "look") renderLookTab();

  applyPanelState();
}

launcher.addEventListener("click", function () {
  if (Date.now() - cmcDragEnd < 300) {
    return; // that was a drag, not a click
  }

  setPanelOpen(!panelOpen);
});

cmcById("cmc-close").addEventListener("click", function () {
  if (cmcPip) {
    cmcPip.close();
    return;
  }

  setPanelOpen(false);
});

coach.querySelectorAll(".tabs button").forEach(function (btn) {
  btn.addEventListener("click", function () {
    setTab(btn.getAttribute("data-tab"));
  });
});


// ---------- coach tab: move displays + hide/show ----------

function renderMoveDisplays() {
  const yourMoveDisplay = cmcById("coach-your-move");
  const opponentMoveDisplay = cmcById("coach-opponent-move");

  if (yourMoveDisplay) {
    yourMoveDisplay.textContent = showSuggestions
      ? currentYourMoveText
      : "Your move: hidden";
  }

  if (opponentMoveDisplay) {
    opponentMoveDisplay.textContent = showSuggestions
      ? currentOpponentMoveText
      : "Opponent's move: hidden";
  }
}


function setYourMoveText(text) {
  currentYourMoveText = text;
  renderMoveDisplays();
}


function setOpponentMoveText(text) {
  currentOpponentMoveText = text;
  renderMoveDisplays();
}


const toggleBtn = cmcById("coach-toggle-btn");

if (toggleBtn) {
  toggleBtn.textContent = showSuggestions ? "Hide moves" : "Show moves";

  toggleBtn.addEventListener("click", function () {
    showSuggestions = !showSuggestions;
    cmcSave("showMoves", showSuggestions);
    toggleBtn.textContent = showSuggestions ? "Hide moves" : "Show moves";
    renderMoveDisplays();
  });
}


// ---------- opening tab ----------

let opMovesOpen = cmcLoad("movesOpen", true);
let opSide = null;
let opKind = cmcLoad("opKind", "open"); // "open" = openings, "gambit" = gambits
let opIdx = null;
let opPly = 0;
let opDeck = [];
let opTimer = null;
let opLimit = 14; // the reel pauses here; "More" continues to the end
const OP_SPEEDS = [["Slow", 1100], ["Normal", 700], ["Fast", 400], ["Turbo", 200]];
let opSpeed = Number(cmcLoad("opSpeed", 400)) || 400; // ms per move (default: Fast)
const OP_START_PLY = 10; // the preview starts after move 5

function opList() {
  return CMC_OPENINGS.filter(function (o) {
    return o.side === opSide && o.kind === opKind;
  });
}

// random order without repeats: "Another" walks through a shuffled deck
function opStop() {
  if (opTimer) {
    clearInterval(opTimer);
    opTimer = null;
  }
  const b = cmcById("cmc-replay");
  if (b) b.textContent = opReelLabel();
}

function opReelLabel() {
  const o = opList()[opIdx];
  if (opTimer) return "⏸ Pause";
  if (o && opPly >= opLimit && opLimit < o.sans.length) return "＋ More";
  return "▶ Replay";
}

function opReelStart(fromStart) {
  const o = opList()[opIdx];
  opStop();
  if (!o) return;
  if (fromStart) {
    opPly = 0;
    opLimit = opKind === "study" ? o.sans.length : Math.min(14, o.sans.length);
  }
  drawOpening();
  opTimer = setInterval(function () {
    const cur = opList()[opIdx];
    if (!cur || !cmcById("cmc-opboard")) { opStop(); return; }
    if (opPly >= opLimit) { opStop(); return; }
    opPly++;
    drawOpening();
    if (opPly >= opLimit) opStop();
  }, opSpeed);
  const b = cmcById("cmc-replay");
  if (b) b.textContent = opReelLabel();
}

function opNext(listLength, current) {
  if (opDeck.length === 0) {
    for (let i = 0; i < listLength; i++) {
      if (i !== current) opDeck.push(i);
    }
    for (let i = opDeck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = opDeck[i];
      opDeck[i] = opDeck[j];
      opDeck[j] = tmp;
    }
  }

  return opDeck.length ? opDeck.pop() : current;
}

function placementToGrid(placement) {
  const grid = [];
  placement.split("/").forEach(function (row) {
    const cells = [];
    for (let i = 0; i < row.length; i++) {
      const ch = row[i];
      if (ch >= "1" && ch <= "8") {
        for (let k = 0; k < Number(ch); k++) cells.push("");
      } else {
        cells.push(ch);
      }
    }
    grid.push(cells);
  });
  return grid; // grid[0] = rank 8 ... grid[7] = rank 1
}

function drawOpening() {
  const list = opList();
  const o = list[opIdx];
  const boardBox = cmcById("cmc-opboard");
  const movesBox = cmcById("cmc-opmoves");

  if (!o || !boardBox || !movesBox) {
    return;
  }

  const step = o.steps[opPly];
  const grid = placementToGrid(step.f);
  const hl = {};

  if (step.m) {
    hl[step.m.substring(0, 2)] = true;
    hl[step.m.substring(2, 4)] = true;
  }

  const flip = opSide === "b";
  let html = "";

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const rr = flip ? 7 - r : r;
      const cc = flip ? 7 - c : c;
      const rank = 8 - rr;
      const file = String.fromCharCode(97 + cc);
      const light = (rr + cc) % 2 === 0;
      const piece = grid[rr][cc];

      let cls = "sq " + (light ? "l" : "d");
      if (hl[file + rank]) cls += " hl";

      let inner = "";
      if (piece) {
        const key = (piece === piece.toUpperCase() ? "w" : "b") + piece.toUpperCase();
        inner += '<img src="' + CMC_PIECES[key] + '" alt="">';
      }
      if (c === 0) inner += '<span class="co rk">' + rank + "</span>";
      if (r === 7) inner += '<span class="co fl">' + file + "</span>";

      html += '<div class="' + cls + '">' + inner + "</div>";
    }
  }

  boardBox.innerHTML = '<div class="frame"><div class="board">' + html + "</div></div>";

  let moves = "";
  for (let i = 0; i < o.sans.length; i++) {
    let label = "";
    if (i % 2 === 0) label += (i / 2 + 1) + ".";
    label += o.sans[i];

    let cls = "";
    if (i + 1 === opPly) cls = "cur";
    else if (i + 1 > opPly) cls = "fut";

    moves += '<span class="' + cls + '">' + cmcEsc(label) + "</span>";
  }
  movesBox.innerHTML = moves;

  const slider = cmcById("cmc-opslider");
  if (slider) slider.value = String(opPly);
}

function renderOpeningTab() {
  const box = cmcById("cmc-tab-opening");

  if (!box) {
    return;
  }

  if (opSide === null) {
    opSide = isGamePage() && getPlayerColor() === "black" ? "b" : "w";
  }

  if (opKind === "study" && opSide === "b") {
    opKind = "open";
  }

  const list = opList();

  if (opIdx === null || opIdx >= list.length) {
    opIdx = Math.floor(Math.random() * list.length);
    opDeck = [];
  }

  const o = list[opIdx];
  opStop();
  opLimit = opKind === "study" ? o.sans.length : Math.min(14, o.sans.length);
  opPly = 0;

  box.innerHTML =
    '<div class="row">' +
    '<div class="seg">' +
    '<button type="button" data-act="op-white" class="' + (opSide === "w" ? "on" : "") + '">White</button>' +
    '<button type="button" data-act="op-black" class="' + (opSide === "b" ? "on" : "") + '">Black</button></div>' +
    '<div class="seg">' +
    '<button type="button" data-act="op-kind-open" class="' + (opKind === "open" ? "on" : "") + '">Openings</button>' +
    '<button type="button" data-act="op-kind-gambit" class="' + (opKind === "gambit" ? "on" : "") + '">Gambits</button>' +
    '<button type="button" data-act="op-kind-study" class="' + (opKind === "study" ? "on" : "") + '">Study</button></div></div>' +
    '<div class="opname">' + cmcEsc(o.name) + "</div>" +
    (o.note ? '<div class="opnote">' + cmcEsc(o.note) + "</div>" : "") +
    '<div id="cmc-opboard"></div>' +
    '<div class="ctrl">' +
    '<button type="button" class="nav" data-act="op-first" title="Start position">⏮</button>' +
    '<button type="button" class="nav" data-act="op-prev" title="Back one move">◀</button>' +
    '<input type="range" id="cmc-opslider" min="0" max="' + o.sans.length + '" value="' + opPly + '">' +
    '<button type="button" class="nav" data-act="op-next" title="Forward one move">▶</button>' +
    '<button type="button" class="nav" data-act="op-last" title="Last move">⏭</button></div>' +
    '<div id="cmc-opmoves"' + (opMovesOpen ? "" : ' class="hidden"') + "></div>" +
    '<div class="row"><span class="sub">Reel speed</span><div class="seg" id="cmc-speed">' +
    OP_SPEEDS.map(function (sp) {
      return '<button type="button" data-act="op-speed" data-ms="' + sp[1] + '" class="' + (opSpeed === sp[1] ? "on" : "") + '">' + sp[0] + "</button>";
    }).join("") + "</div></div>" +
    '<div class="botrow"><button class="btn small" type="button" id="cmc-movesbtn" data-act="op-moves">' + (opMovesOpen ? "▴ Moves" : "▾ Moves") + "</button>" +
    '<button class="btn small" type="button" id="cmc-replay" data-act="op-reel">▶ Replay</button>' +
    '<button class="btn primary" type="button" data-act="op-other">' + (opKind === "study" ? "➡ Next line" : opKind === "gambit" ? "🎲 Another gambit" : "🎲 Another opening") + "</button></div>";

  cmcById("cmc-opslider").addEventListener("input", function (e) {
    opStop();
    opPly = Number(e.target.value);
    drawOpening();
  });

  opReelStart(true); // plays like a reel: move 1, 2, 3 ...
}


// ---------- score tab (best-of match, winner stays on) ----------

let match = cmcLoad("match", null);
if (match && !match.i1) { match.i1 = "○"; match.i2 = "△"; }
let setupIcons = null;
let resetArmed = false;
let resetTimer = null;

function matchStats(m) {
  let s1 = 0;
  let s2 = 0;
  let draws = 0;
  let playing = 1;
  let k1 = 0; // current win streaks
  let k2 = 0;
  let bonus1 = 0;
  let bonus2 = 0;

  m.log.forEach(function (r) {
    if (r === 1) {
      s1++; playing = 1; k1++; k2 = 0;
      if (m.streak && k1 === 3) { s1++; bonus1++; k1 = 0; }
    } else if (r === 2) {
      s2++; playing = 2; k2++; k1 = 0;
      if (m.streak && k2 === 3) { s2++; bonus2++; k2 = 0; }
    } else { draws++; k1 = 0; k2 = 0; }
  });

  const target = Math.ceil(m.bestOf / 2);
  const winner = s1 >= target ? 1 : s2 >= target ? 2 : 0;

  return { k1: k1, k2: k2, bonus1: bonus1, bonus2: bonus2, s1: s1, s2: s2, draws: draws, playing: playing, target: target, winner: winner };
}

function updateMatchLine() {
  const line = cmcById("cmc-match-line");
  const text = cmcById("cmc-launcher-text");

  if (!line || !text) {
    return;
  }

  if (!match) {
    line.style.display = "none";
    text.textContent = "COACH";
    return;
  }

  const st = matchStats(match);

  line.style.display = "block";
  line.innerHTML =
    cmcEsc(match.i1) + " " + cmcEsc(match.p1) +
    '<span class="sc">' + st.s1 + " – " + st.s2 + "</span>" +
    cmcEsc(match.p2) + " " + cmcEsc(match.i2);

  text.textContent = match.i1 + " " + st.s1 + "–" + st.s2 + " " + match.i2;
}

let pickOpen = { 1: true, 2: true };
let setupDraft = null; // what you typed in the setup form (kept in memory so a redraw never loses it)

function pickerHtml(group, selected, taken) {
  if (!pickOpen[group]) {
    return (
      '<button type="button" class="symbtn" data-act="pick-open-' + group + '" title="Change symbol">' + selected + "</button>"
    );
  }

  let html = '<div class="picker">';
  CMC_ICONS.forEach(function (icon) {
    if (icon === taken) return; // the other player already has this one
    html +=
      '<button type="button" data-act="pick-' + group + '" data-icon="' + icon + '" class="' +
      (icon === selected ? "on" : "") + '">' + icon + "</button>";
  });
  return html + "</div>";
}

function playerFieldHtml(group, icon, taken, placeholder, value) {
  const input =
    '<input type="text" id="cmc-p' + group + '" maxlength="16" placeholder="' + placeholder + '" value="' + cmcEsc(value) + '">';

  if (pickOpen[group]) {
    return '<div class="field p' + group + '">' + pickerHtml(group, icon, taken) + input + "</div>";
  }

  return '<div class="field p' + group + '"><div class="prow">' + pickerHtml(group, icon, taken) + input + "</div></div>";
}

function renderScoreTab() {
  const box = cmcById("cmc-tab-score");

  if (!box) {
    return;
  }

  updateMatchLine();

  if (!match) {
    const last = setupDraft || cmcLoad("names", { p1: "", p2: "", bestOf: 5, i1: "○", i2: "△" });

    if (!setupIcons) {
      setupIcons = { i1: last.i1 || "○", i2: last.i2 || "△" };
    }

    if (setupIcons.i1 === setupIcons.i2) {
      setupIcons.i2 = CMC_ICONS.filter(function (x) { return x !== setupIcons.i1; })[0];
    }

    let options = "";
    [1, 3, 5, 7, 9, 11, 15].forEach(function (n) {
      options += '<option value="' + n + '"' + (n === last.bestOf ? " selected" : "") + ">Best of " + n + "</option>";
    });

    box.innerHTML =
      playerFieldHtml(1, setupIcons.i1, setupIcons.i2, "Player 456", last.p1) +
      playerFieldHtml(2, setupIcons.i2, setupIcons.i1, "Player 067", last.p2) +
      '<div class="field"><label style="color:var(--mut)">Match length</label><select id="cmc-bestof">' + options + "</select></div>" +
      '<div class="field"><label style="color:var(--mut)">Streak bonus</label><select id="cmc-streak">' +
      '<option value="0"' + (last.streak ? "" : " selected") + ">Off</option>" +
      '<option value="1"' + (last.streak ? " selected" : "") + ">🔥 3 wins in a row = 4 points</option></select></div>" +
      '<button class="btn primary wide" type="button" data-act="sc-start">Start match</button>';
    return;
  }

  const st = matchStats(match);
  const playingName = st.playing === 1 ? match.p1 : match.p2;
  const done = !!st.winner;

  let html =
    '<div class="sub bestof">Best of ' + match.bestOf + " · first to " + st.target + (match.streak ? " · 🔥 3 in a row = +1" : "") + "</div>" +
    '<div class="score">' +
    '<div class="pl a' + (st.playing === 1 && !done ? " playing" : "") + '">' +
    '<div class="sym">' + cmcEsc(match.i1) + '</div><div class="nm">' + cmcEsc(match.p1) + '</div>' +
    '<div class="pt">' + st.s1 + '</div><div class="tag">' + (st.playing === 1 && !done ? "▶ PLAYING" : "") + (match.streak && st.k1 ? " 🔥" + st.k1 + "/3" : "") + "</div></div>" +
    '<div class="pl b' + (st.playing === 2 && !done ? " playing" : "") + '">' +
    '<div class="sym">' + cmcEsc(match.i2) + '</div><div class="nm">' + cmcEsc(match.p2) + '</div>' +
    '<div class="pt">' + st.s2 + '</div><div class="tag">' + (st.playing === 2 && !done ? "▶ PLAYING" : "") + (match.streak && st.k2 ? " 🔥" + st.k2 + "/3" : "") + "</div></div>" +
    "</div>";

  if (done) {
    const winName = st.winner === 1 ? match.p1 : match.p2;
    const winIcon = st.winner === 1 ? match.i1 : match.i2;
    html += '<div class="win">🏆 ' + cmcEsc(winIcon) + " " + cmcEsc(winName) + " wins " + st.s1 + "–" + st.s2 + "</div>";
  }

  html +=
    '<div class="btns two">' +
    '<button class="btn primary" type="button" data-act="sc-p1"' + (done ? " disabled" : "") + ">+1 " + cmcEsc(match.i1) + " " + cmcEsc(match.p1) + "</button>" +
    '<button class="btn teal" type="button" data-act="sc-p2"' + (done ? " disabled" : "") + ">+1 " + cmcEsc(match.i2) + " " + cmcEsc(match.p2) + "</button></div>" +
    '<div class="btns three">' +
    '<button class="btn" type="button" data-act="sc-draw"' + (done ? " disabled" : "") + ">Draw " + st.draws + "</button>" +
    '<button class="btn" type="button" data-act="sc-undo"' + (match.log.length ? "" : " disabled") + ">Undo</button>" +
    '<button class="btn" type="button" data-act="sc-reset">' + (resetArmed ? "Sure?" : "New") + "</button></div>";

  if (!done) {
    html += '<div class="sub bestof">Winner stays on · <b>' + cmcEsc(playingName) + "</b> plays now</div>";
  }

  box.innerHTML = html;
}

function scoreAction(act, el) {
  if (act === "pick-1" || act === "pick-2" || act === "pick-open-1" || act === "pick-open-2") {
    if (!setupIcons) setupIcons = { i1: "○", i2: "△" };
    const p1 = cmcById("cmc-p1");
    const p2 = cmcById("cmc-p2");
    const keep = Object.assign({ p1: "", p2: "", bestOf: 5 }, setupDraft || cmcLoad("names", {}));

    // keep what the user typed while re-drawing
    keep.p1 = p1 ? p1.value : keep.p1;
    keep.p2 = p2 ? p2.value : keep.p2;
    keep.bestOf = Number(cmcById("cmc-bestof").value) || 5;
    keep.streak = cmcById("cmc-streak").value === "1";
    keep.i1 = setupIcons.i1;
    keep.i2 = setupIcons.i2;

    if (act === "pick-1") { keep.i1 = el.getAttribute("data-icon"); pickOpen[1] = false; }
    else if (act === "pick-2") { keep.i2 = el.getAttribute("data-icon"); pickOpen[2] = false; }
    else if (act === "pick-open-1") pickOpen[1] = true;
    else pickOpen[2] = true;

    setupIcons = { i1: keep.i1, i2: keep.i2 };
    setupDraft = keep;
    cmcSave("names", keep);
    renderScoreTab();
    return;
  }

  if (act === "sc-start") {
    const p1 = cmcById("cmc-p1").value.trim() || "Player 456";
    const p2 = cmcById("cmc-p2").value.trim() || "Player 067";
    const bestOf = Number(cmcById("cmc-bestof").value) || 5;
    const icons = setupIcons || { i1: "○", i2: "△" };
    const streak = cmcById("cmc-streak").value === "1";

    cmcSave("names", { p1: p1, p2: p2, bestOf: bestOf, streak: streak, i1: icons.i1, i2: icons.i2 });
    match = { p1: p1, p2: p2, i1: icons.i1, i2: icons.i2, bestOf: bestOf, streak: streak, log: [] };
  } else if (match && act === "sc-p1" && !matchStats(match).winner) {
    match.log.push(1);
  } else if (match && act === "sc-p2" && !matchStats(match).winner) {
    match.log.push(2);
  } else if (match && act === "sc-draw" && !matchStats(match).winner) {
    match.log.push(0);
  } else if (match && act === "sc-undo") {
    match.log.pop();
  } else if (match && act === "sc-reset") {
    if (!resetArmed) {
      resetArmed = true;
      clearTimeout(resetTimer);
      resetTimer = setTimeout(function () {
        resetArmed = false;
        renderScoreTab();
      }, 3000);
      renderScoreTab();
      return;
    }

    resetArmed = false;
    clearTimeout(resetTimer);
    setupDraft = { p1: match.p1, p2: match.p2, bestOf: match.bestOf, streak: !!match.streak, i1: match.i1, i2: match.i2 };
    cmcSave("names", setupDraft);
    setupIcons = { i1: match.i1, i2: match.i2 };
    pickOpen = { 1: true, 2: true };
    match = null;
  }

  cmcSave("match", match);
  renderScoreTab();
}


// ---------- look tab: themes, board size, editable colors ----------

const CMC_FONT_SANS = '"Trebuchet MS", "Segoe UI", system-ui, sans-serif';
const CMC_FONT_LICHESS = '"Noto Sans", "Segoe UI", system-ui, sans-serif';

const CMC_FONT_VINYL = 'Georgia, "Palatino Linotype", "Times New Roman", serif';

const CMC_GROUPS = [
  ["space", "🌌 Space"],
  ["music", "🎧 Music"],
  ["chill", "🌿 Chill"],
  ["classic", "♟ Classic"]
];

const CMC_THEMES = {
  nebula: {
    name: "Nebula", group: "space",
    v: { ink: "#efeaff", bg1: "#1a1040", bg2: "#0a0620", accent: "#ff6ec7", onAccent: "#1a0630",
      accent2: "#5ee7ff", onAccent2: "#04202a", gold: "#ffe28a", onGold: "#2a1d00", lt: "#d9ccff", dk: "#6a4fc4",
      hl: "rgba(255,110,199,.45)", star: "rgba(255,255,255,.75)", gp: "45%", radius: "16px",
      font: CMC_FONT_SANS, tls: "2px", ttt: "uppercase" }
  },
  tokyo: {
    name: "Tokyo Night", group: "space",
    v: { ink: "#c0caf5", bg1: "#24283b", bg2: "#1a1b26", accent: "#7aa2f7", onAccent: "#16161e",
      accent2: "#bb9af7", onAccent2: "#16161e", gold: "#e0af68", onGold: "#16161e", lt: "#c0caf5", dk: "#565f89",
      hl: "rgba(122,162,247,.5)", star: "rgba(192,202,245,.35)", gp: "26%", radius: "14px",
      font: CMC_FONT_SANS, tls: "2px", ttt: "uppercase" }
  },
  aurora: {
    name: "Aurora (Nord)", group: "space",
    v: { ink: "#eceff4", bg1: "#2e3440", bg2: "#232831", accent: "#88c0d0", onAccent: "#232831",
      accent2: "#a3be8c", onAccent2: "#232831", gold: "#ebcb8b", onGold: "#232831", lt: "#d8dee9", dk: "#5e81ac",
      hl: "rgba(163,190,140,.5)", star: "rgba(255,255,255,.3)", gp: "20%", radius: "14px",
      font: CMC_FONT_SANS, tls: "2px", ttt: "uppercase" }
  },
  mars: {
    name: "Mars", group: "space",
    v: { ink: "#fbe9e1", bg1: "#3a1a14", bg2: "#1f0e0a", accent: "#ff6b3d", onAccent: "#1f0e0a",
      accent2: "#ffc857", onAccent2: "#2a1a00", gold: "#ffc857", onGold: "#2a1a00", lt: "#f1d3b3", dk: "#b5532f",
      hl: "rgba(255,200,87,.5)", star: "rgba(255,200,150,.4)", gp: "28%", radius: "14px",
      font: CMC_FONT_SANS, tls: "2px", ttt: "uppercase" }
  },
  midnight: {
    name: "Midnight Blue", group: "space",
    v: { ink: "#e6edf5", bg1: "#1f2a38", bg2: "#131a24", accent: "#5aa9ff", onAccent: "#04121f",
      accent2: "#7ee0c3", onAccent2: "#06201a", gold: "#ffd479", onGold: "#2a1d00", lt: "#dee3e6", dk: "#8ca2ad",
      hl: "rgba(90,169,255,.45)", star: "rgba(255,255,255,.28)", gp: "22%", radius: "14px",
      font: CMC_FONT_SANS, tls: "2px", ttt: "uppercase" }
  },
  synthwave: {
    name: "Synthwave '84", group: "music",
    v: { ink: "#f4eeff", bg1: "#262335", bg2: "#171321", accent: "#ff7edb", onAccent: "#241b2f",
      accent2: "#36f9f6", onAccent2: "#0d1b1b", gold: "#fede5d", onGold: "#241b2f", lt: "#f3d9ff", dk: "#8b5cc9",
      hl: "rgba(54,249,246,.42)", star: "rgba(255,255,255,.45)", gp: "50%", radius: "14px",
      font: CMC_FONT_SANS, tls: "2px", ttt: "uppercase" }
  },
  lofi: {
    name: "Lo-fi Chill", group: "music",
    v: { ink: "#cdd6f4", bg1: "#1e1e2e", bg2: "#11111b", accent: "#cba6f7", onAccent: "#1e1e2e",
      accent2: "#94e2d5", onAccent2: "#11111b", gold: "#f9e2af", onGold: "#11111b", lt: "#f5e0dc", dk: "#7f849c",
      hl: "rgba(203,166,247,.5)", star: "rgba(205,214,244,.25)", gp: "18%", radius: "16px",
      font: CMC_FONT_SANS, tls: "1px", ttt: "uppercase" }
  },
  vinyl: {
    name: "Vinyl", group: "music",
    v: { ink: "#f4e8d0", bg1: "#241912", bg2: "#120c08", accent: "#ff9f1c", onAccent: "#1c1004",
      accent2: "#e9d8b4", onAccent2: "#1c1410", gold: "#ffd166", onGold: "#2a1d00", lt: "#ecd9b8", dk: "#8a5a3b",
      hl: "rgba(255,159,28,.5)", star: "transparent", gp: "16%", radius: "12px",
      font: CMC_FONT_VINYL, tls: "2px", ttt: "uppercase" }
  },
  arcade: {
    name: "Arcade (retro)", group: "music",
    v: { ink: "#f1ecff", bg1: "#1d1446", bg2: "#0f0b26", accent: "#ff3d8b", onAccent: "#ffffff",
      accent2: "#22d3c5", onAccent2: "#06221f", gold: "#ffd166", onGold: "#2a1d00", lt: "#f3e5c0", dk: "#2f9e92",
      hl: "rgba(255,61,139,.42)", star: "rgba(255,255,255,.55)", gp: "40%", radius: "18px",
      font: CMC_FONT_SANS, tls: "2px", ttt: "uppercase" }
  },
  kush: {
    name: "Kush", group: "chill",
    v: { ink: "#eaf6dc", bg1: "#16261a", bg2: "#0d1810", accent: "#7ed957", onAccent: "#0b1a0a",
      accent2: "#d4af37", onAccent2: "#1a1400", gold: "#d4af37", onGold: "#1a1400", lt: "#e9f5d0", dk: "#5a8f3d",
      hl: "rgba(212,175,55,.5)", star: "rgba(190,255,150,.35)", gp: "30%", radius: "16px",
      font: CMC_FONT_SANS, tls: "2px", ttt: "uppercase" }
  },
  haze: {
    name: "Purple Haze", group: "chill",
    v: { ink: "#f3eaff", bg1: "#2a1448", bg2: "#170a2b", accent: "#a259ff", onAccent: "#ffffff",
      accent2: "#b6ff3b", onAccent2: "#14210a", gold: "#ffe66d", onGold: "#2a1d00", lt: "#e8d9ff", dk: "#7a4fc0",
      hl: "rgba(182,255,59,.42)", star: "rgba(255,255,255,.4)", gp: "38%", radius: "16px",
      font: CMC_FONT_SANS, tls: "2px", ttt: "uppercase" }
  },
  forest: {
    name: "Forest", group: "chill",
    v: { ink: "#e6eede", bg1: "#243222", bg2: "#19231a", accent: "#8fbf4a", onAccent: "#10200a",
      accent2: "#e0b25c", onAccent2: "#231800", gold: "#e0b25c", onGold: "#231800", lt: "#ffffdd", dk: "#86a666",
      hl: "rgba(255,214,10,.45)", star: "transparent", gp: "0%", radius: "12px",
      font: CMC_FONT_SANS, tls: "1px", ttt: "uppercase" }
  },
  lichess: {
    name: "Lichess Dark", group: "classic",
    v: { ink: "#d6d6d6", bg1: "#2b2926", bg2: "#211f1d", accent: "#629924", onAccent: "#ffffff",
      accent2: "#3692e7", onAccent2: "#ffffff", gold: "#e2c25b", onGold: "#1f1900", lt: "#f0d9b5", dk: "#b58863",
      hl: "rgba(155,199,0,.41)", star: "transparent", gp: "0%", radius: "10px",
      font: CMC_FONT_LICHESS, tls: "0px", ttt: "none" }
  },
  paper: {
    name: "Paper (light)", group: "classic",
    v: { ink: "#2b2b2b", bg1: "#fbf7ef", bg2: "#eee6d6", accent: "#d9541e", onAccent: "#ffffff",
      accent2: "#2f7f78", onAccent2: "#ffffff", gold: "#ffd166", onGold: "#2a1d00", lt: "#f0d9b5", dk: "#b58863",
      hl: "rgba(255,200,0,.5)", star: "transparent", gp: "0%", radius: "10px",
      font: CMC_FONT_LICHESS, tls: "0px", ttt: "none" }
  }
};

const CMC_CUSTOM_KEYS = [
  ["bg1", "Panel"], ["ink", "Text"], ["accent", "Accent 1"], ["accent2", "Accent 2"],
  ["lt", "Light squares"], ["dk", "Dark squares"]
];

const CMC_LOOK_DEFAULT = { theme: "midnight", bs: 360, radius: null, glow: true, customInit: false, custom: null };

let look = Object.assign({}, CMC_LOOK_DEFAULT, cmcLoad("look", {}));

function cmcContrast(hex) {
  const m = /^#([0-9a-f]{6})$/i.exec(hex || "");
  if (!m) return "#ffffff";
  const n = parseInt(m[1], 16);
  const lum = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
  return lum > 0.6 ? "#111111" : "#ffffff";
}

function cmcCustomVars(c) {
  return {
    ink: c.ink, bg1: c.bg1, bg2: "color-mix(in srgb, " + c.bg1 + " 78%, #000)",
    accent: c.accent, onAccent: cmcContrast(c.accent),
    accent2: c.accent2, onAccent2: cmcContrast(c.accent2),
    gold: "#ffd166", onGold: "#2a1d00", lt: c.lt, dk: c.dk,
    hl: "color-mix(in srgb, " + c.accent + " 45%, transparent)",
    star: "rgba(255,255,255,.3)", gp: "25%", radius: "14px",
    font: CMC_FONT_SANS, tls: "1px", ttt: "uppercase"
  };
}

function cmcThemeVars() {
  if (look.theme === "custom" && look.custom) return cmcCustomVars(look.custom);
  return Object.assign({}, (CMC_THEMES[look.theme] || CMC_THEMES.midnight).v);
}

function cmcApplyLook() {
  const v = cmcThemeVars();

  if (!look.glow) {
    v.gp = "0%";
    v.star = "transparent";
  }

  if (look.radius !== null && look.radius !== undefined) {
    v.radius = look.radius + "px";
  }

  Object.keys(v).forEach(function (key) {
    cmcRoot.style.setProperty("--" + key, v[key]);
  });

  cmcRoot.style.setProperty("--bs", look.bs + "px");

  if (typeof cmcApplyPos === "function" && typeof cmcPos !== "undefined") cmcApplyPos();
}

function cmcSaveLook() {
  cmcSave("look", look);
}

function renderLookTab() {
  const box = cmcById("cmc-tab-look");

  if (!box) {
    return;
  }

  function tileHtml(id) {
    const v = id === "custom" ? cmcCustomVars(look.custom || CMC_THEMES.arcade.v) : CMC_THEMES[id].v;
    const name = id === "custom" ? "Custom (edit)" : CMC_THEMES[id].name;

    return (
      '<button type="button" class="tile' + (look.theme === id ? " on" : "") + '" data-act="theme" data-theme="' + id + '">' +
      '<span class="sw"><i style="background:' + v.lt + '"></i><i style="background:' + v.dk + '"></i>' +
      '<i style="background:' + v.accent + '"></i><i style="background:' + v.accent2 + '"></i></span>' +
      "<span>" + cmcEsc(name) + "</span></button>"
    );
  }

  let tiles = "";
  CMC_GROUPS.forEach(function (g) {
    tiles += '<div class="gh">' + g[1] + '</div><div class="themes">';
    Object.keys(CMC_THEMES).forEach(function (id) {
      if (CMC_THEMES[id].group === g[0]) tiles += tileHtml(id);
    });
    tiles += "</div>";
  });
  tiles += '<div class="gh">🎨 Yours</div><div class="themes">' + tileHtml("custom") + "</div>";

  // little preview strip so you can see the board colours while editing
  const pv = [["wK", "l"], ["bQ", "d"], ["wN", "l"], ["bP", "d"], ["wR", "l"], ["bB", "d"], ["wP", "l"], ["bK", "d"],
    ["bR", "d"], ["wQ", "l"], ["bN", "d"], ["wB", "l"], ["bP", "d"], ["wP", "l"], ["wN", "d"], ["bQ", "l"]];
  let preview = "";
  pv.forEach(function (cell, i) {
    const hl = i === 2 ? " hl" : "";
    preview += '<div class="sq ' + cell[1] + hl + '"><img src="' + CMC_PIECES[cell[0]] + '" alt=""></div>';
  });

  let custom = "";
  if (look.theme === "custom") {
    custom += '<div class="sub" style="margin:4px 0 2px;">Pick your own colours</div>';
    CMC_CUSTOM_KEYS.forEach(function (pair) {
      custom +=
        '<div class="crow"><span>' + pair[1] + '</span><input type="color" data-ckey="' + pair[0] +
        '" value="' + look.custom[pair[0]] + '"></div>';
    });
  }

  const radiusNow = look.radius === null || look.radius === undefined
    ? parseInt(String(cmcThemeVars().radius), 10) || 14
    : look.radius;

  box.innerHTML =
    tiles +
    '<div class="prev">' + preview + "</div>" +
    custom +
    '<div class="field"><label><span>Board size</span><span id="cmc-bs-val">' + look.bs + 'px</span></label>' +
    '<input type="range" id="cmc-bs" min="240" max="460" step="10" value="' + look.bs + '">' +
    '<div class="presets"><button type="button" class="btn" data-act="look-size" data-size="300">Small</button>' +
    '<button type="button" class="btn" data-act="look-size" data-size="360">Medium</button>' +
    '<button type="button" class="btn" data-act="look-size" data-size="420">Large</button></div></div>' +
    '<div class="field"><label><span>Roundness</span><span id="cmc-rad-val">' + radiusNow + 'px</span></label>' +
    '<input type="range" id="cmc-rad" min="2" max="26" step="1" value="' + radiusNow + '"></div>' +
    '<label class="chk"><input type="checkbox" id="cmc-glow"' + (look.glow ? " checked" : "") + '> Glow &amp; stars</label>' +
    '<div class="btns two"><button type="button" class="btn" data-act="look-pos">Reset position</button>' +
    '<button type="button" class="btn" data-act="look-reset">Reset look</button></div>' +
    '<div class="sub" style="text-align:center;margin-top:6px;">Tip: drag the panel or the button to move it</div>';

  cmcById("cmc-bs").addEventListener("input", function (e) {
    look.bs = Number(e.target.value);
    cmcById("cmc-bs-val").textContent = look.bs + "px";
    cmcApplyLook();
    cmcSaveLook();
  });

  cmcById("cmc-rad").addEventListener("input", function (e) {
    look.radius = Number(e.target.value);
    cmcById("cmc-rad-val").textContent = look.radius + "px";
    cmcApplyLook();
    cmcSaveLook();
  });

  cmcById("cmc-glow").addEventListener("change", function (e) {
    look.glow = e.target.checked;
    cmcApplyLook();
    cmcSaveLook();
  });

  box.querySelectorAll("input[type=color]").forEach(function (input) {
    input.addEventListener("input", function () {
      look.custom[input.getAttribute("data-ckey")] = input.value;
      cmcApplyLook();
      cmcSaveLook();
    });
  });
}

function lookAction(act, el) {
  if (act === "look-pos") {
    cmcPos = JSON.parse(JSON.stringify(CMC_POS_DEFAULT));
    cmcSave("pos", cmcPos);
    cmcApplyPos();
    return;
  }

  if (act === "theme") {
    const id = el.getAttribute("data-theme");

    if (id === "custom" && !look.customInit) {
      // start the custom theme from whatever you are looking at right now
      const base = cmcThemeVars();
      look.custom = { bg1: base.bg1, ink: base.ink, accent: base.accent, accent2: base.accent2, lt: base.lt, dk: base.dk };
      look.customInit = true;
    }

    look.theme = id;
  } else if (act === "look-size") {
    look.bs = Number(el.getAttribute("data-size"));
  } else if (act === "look-reset") {
    look = Object.assign({}, CMC_LOOK_DEFAULT);
  }

  cmcApplyLook();
  cmcSaveLook();
  renderLookTab();
}


// ---------- position + drag to move ----------

const CMC_POS_DEFAULT = { launcher: { right: 6, top: 6 }, panel: { right: 6, top: 48 } };
let cmcPos = cmcLoad("pos", null) || JSON.parse(JSON.stringify(CMC_POS_DEFAULT));
let cmcDragEnd = 0;

function cmcClamp(el, p) {
  const w = el.offsetWidth || 40;
  const vw = document.documentElement.clientWidth || window.innerWidth;

  p.right = Math.max(0, Math.min(p.right, vw - w));
  p.top = Math.max(0, Math.min(p.top, window.innerHeight - 44));
  return p;
}

function cmcApplyPos() {
  if (cmcPip) return;
  const l = cmcClamp(launcher, cmcPos.launcher);
  launcher.style.right = l.right + "px";
  launcher.style.top = l.top + "px";

  if (panelOpen) {
    const p = cmcClamp(coach, cmcPos.panel);
    coach.style.right = p.right + "px";
    coach.style.top = p.top + "px";
    coach.style.maxHeight = Math.max(200, window.innerHeight - p.top - 10) + "px";
  }
}

function cmcMakeDraggable(el, key, skipSelector) {
  let drag = null;

  el.addEventListener("pointerdown", function (e) {
    if (e.button !== 0 || cmcPip) return;
    if (skipSelector && e.target.closest && e.target.closest(skipSelector)) return;

    if (el === coach && coach.scrollHeight > coach.clientHeight &&
        e.clientX > coach.getBoundingClientRect().left + coach.clientWidth) {
      return; // grabbed the scrollbar
    }

    drag = { x: e.clientX, y: e.clientY, right: cmcPos[key].right, top: cmcPos[key].top, moved: false, id: e.pointerId };
    try { el.setPointerCapture(e.pointerId); } catch (err) {} // keep getting move events even on a fast flick
  });

  el.addEventListener("pointermove", function (e) {
    if (!drag) return;

    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;

    if (!drag.moved) {
      if (Math.abs(dx) + Math.abs(dy) < 5) return;
      drag.moved = true;
      el.classList.add("dragging");
      try { el.setPointerCapture(drag.id); } catch (err) {}
    }

    cmcPos[key].right = drag.right - dx;
    cmcPos[key].top = drag.top + dy;
    cmcApplyPos();
  });

  function end() {
    if (!drag) return;

    const moved = drag.moved;
    drag = null;
    el.classList.remove("dragging");

    if (moved) {
      cmcDragEnd = Date.now();
      cmcSave("pos", cmcPos);
    }
  }

  el.addEventListener("pointerup", end);
  el.addEventListener("pointercancel", end);
}

cmcMakeDraggable(launcher, "launcher", null);
cmcMakeDraggable(coach, "panel", "button, input, select, textarea, label, a, [data-act]");
window.addEventListener("resize", cmcApplyPos);


// ---------- pop out into a floating window (Chrome's Picture-in-Picture for documents) ----------

let cmcPip = null;
let cmcFlashTimer = null;

function cmcFlash(message) {
  const box = cmcById("cmc-flash");
  if (!box) return;

  box.textContent = message;
  box.style.display = "block";
  clearTimeout(cmcFlashTimer);
  cmcFlashTimer = setTimeout(function () {
    box.style.display = "none";
  }, 4000);
}

function cmcDock() {
  if (!cmcPip) return;

  cmcPip = null;
  cmcRoot.classList.remove("pip");
  document.body.appendChild(cmcHost);
  cmcById("cmc-pop").title = "Pop out into a floating window";
  applyPanelState();
  cmcApplyPos();
}

async function cmcTogglePip() {
  if (cmcPip) {
    cmcPip.close();
    return;
  }

  if (!window.documentPictureInPicture) {
    cmcFlash("Pop-out isn't supported by this browser.");
    return;
  }

  try {
    if (!panelOpen) setPanelOpen(true);

    const w = Math.round(coach.offsetWidth) || 420;
    const h = Math.min(Math.round(coach.offsetHeight) || 760, 900);
    const pip = await window.documentPictureInPicture.requestWindow({ width: w, height: h });

    cmcPip = pip;
    pip.document.documentElement.style.background = "#111";
    pip.document.body.style.margin = "0";
    pip.document.body.style.background = "#111";

    cmcRoot.classList.add("pip");
    pip.document.body.appendChild(cmcHost);
    cmcById("cmc-pop").title = "Dock back into the page";
    pip.addEventListener("pagehide", cmcDock);
  } catch (err) {
    cmcPip = null;
    cmcRoot.classList.remove("pip");
    cmcFlash("Couldn't open the pop-out window.");
    console.log("Chess Move Coach: pop-out failed", err);
  }
}

cmcById("cmc-pop").addEventListener("click", cmcTogglePip);


// ---------- one click handler for everything with data-act ----------

coach.addEventListener("click", function (event) {
  const el = event.target.closest("[data-act]");

  if (!el) {
    return;
  }

  const act = el.getAttribute("data-act");

  if (act.indexOf("sc-") === 0 || act.indexOf("pick-") === 0) {
    scoreAction(act, el);
    return;
  }

  if (act === "theme" || act.indexOf("look-") === 0) {
    lookAction(act, el);
    return;
  }

  if (act === "live-open") {
    const target = CMC_OPENINGS[Number(el.getAttribute("data-i"))];
    if (target) {
      opSide = target.side;
      opKind = target.kind;
      cmcSave("opKind", opKind);
      opDeck = [];
      opIdx = opList().indexOf(target);
      setTab("opening");
    }
    return;
  }

  if (act === "op-speed") {
    opSpeed = Number(el.getAttribute("data-ms")) || 400;
    cmcSave("opSpeed", opSpeed);
    Array.prototype.forEach.call(cmcById("cmc-speed").children, function (b) {
      b.classList.toggle("on", b === el);
    });
    if (opTimer) opReelStart(false); // keep playing from here at the new speed
    return;
  }

  if (act === "op-reel") {
    if (opTimer) {
      opStop();
    } else {
      const cur = opList()[opIdx];
      if (cur && opPly >= opLimit && opLimit < cur.sans.length) {
        opLimit = cur.sans.length; // "More": keep going to the full depth
        opReelStart(false);
      } else {
        opReelStart(true);
      }
    }
    return;
  }

  if (act === "op-white" || act === "op-black") {
    const wanted = act === "op-white" ? "w" : "b";
    if (opSide !== wanted) {
      opSide = wanted;
      if (opSide === "b" && opKind === "study") opKind = "open";
      opIdx = null;
      opDeck = [];
      renderOpeningTab();
    }
    return;
  }

  if (act === "op-kind-open" || act === "op-kind-gambit" || act === "op-kind-study") {
    const wantedKind = act === "op-kind-open" ? "open" : act === "op-kind-gambit" ? "gambit" : "study";
    if (wantedKind === "study") opSide = "w"; // the study lines are White repertoire
    if (opKind !== wantedKind) {
      opKind = wantedKind;
      cmcSave("opKind", opKind);
      opIdx = null;
      opDeck = [];
      renderOpeningTab();
    }
    return;
  }

  const list = opList();
  const o = list[opIdx];

  if (!o) {
    return;
  }

  if (act !== "op-moves" && act.indexOf("op-") === 0) {
    opStop();
  }

  if (act === "op-moves") {
    opMovesOpen = !opMovesOpen;
    cmcSave("movesOpen", opMovesOpen);
    cmcById("cmc-opmoves").classList.toggle("hidden", !opMovesOpen);
    el.textContent = opMovesOpen ? "▴ Moves" : "▾ Moves";
  } else if (act === "op-other") {
    opIdx = opKind === "study" ? (opIdx + 1) % list.length : opNext(list.length, opIdx);
    renderOpeningTab();
  } else if (act === "op-first") {
    opPly = 0;
    drawOpening();
  } else if (act === "op-prev") {
    opPly = Math.max(0, opPly - 1);
    drawOpening();
  } else if (act === "op-next") {
    opPly = Math.min(o.sans.length, opPly + 1);
    drawOpening();
  } else if (act === "op-last") {
    opPly = o.sans.length;
    drawOpening();
  }
});


function cmcInit() {
  cmcApplyLook();
  cmcApplyPos();
  renderMoveDisplays();
  updateMatchLine();

  if (currentTab === "opening") renderOpeningTab();
  if (currentTab === "score") renderScoreTab();
  if (currentTab === "look") renderLookTab();

  applyPanelState();
  cmcApplyPos();
}


// ===========================================================
// Board reading + Stockfish analysis (unchanged)
// ===========================================================

function getPlayerColor() {
  const wraps = document.querySelectorAll(".cg-wrap");

  for (let i = 0; i < wraps.length; i++) {
    const wrap = wraps[i];

    if (wrap.closest(".round__app__board")) {
      if (wrap.classList.contains("orientation-black")) {
        return "black";
      }
      return "white";
    }
  }

  if (wraps.length > 0) {
    if (wraps[0].classList.contains("orientation-black")) {
      return "black";
    }
    return "white";
  }

  return "white";
}


function getSideToMoveIsWhite() {
  const whiteClock = document.querySelector(".rclock-white");
  const blackClock = document.querySelector(".rclock-black");

  if (whiteClock && whiteClock.classList.contains("running")) {
    return true;
  }

  if (blackClock && blackClock.classList.contains("running")) {
    return false;
  }

  return null;
}


function getBoardPosition() {
  const board = document.querySelector("cg-board");

  if (!board) {
    return [];
  }

  const pieces = board.querySelectorAll("piece");

  const position = [];

  const files = ["a", "b", "c", "d", "e", "f", "g", "h"];

  const pieceLetters = {
    pawn: "P",
    knight: "N",
    bishop: "B",
    rook: "R",
    queen: "Q",
    king: "K"
  };

  const boardSize = board.getBoundingClientRect().width;

  if (!boardSize) {
    return [];
  }

  const squareSize = boardSize / 8;
  const isFlipped = getPlayerColor() === "black";

  pieces.forEach((piece) => {
    const classAttribute = piece.getAttribute("class");

    if (!classAttribute) {
      return;
    }

    const classes = classAttribute.split(" ");

    const color = classes[0];
    const type = classes[1];

    if (!pieceLetters[type]) {
      return;
    }

    const transform = piece.style.transform;

    const match = transform.match(
      /translate\(([\d.]+)px,\s*([\d.]+)px\)/
    );

    if (!match) {
      return;
    }

    const x = Number(match[1]);
    const y = Number(match[2]);

    let fileIndex = Math.round(x / squareSize);
    let rank = 8 - Math.round(y / squareSize);

    if (isFlipped) {
      fileIndex = 7 - fileIndex;
      rank = 9 - rank;
    }

    if (
      fileIndex < 0 ||
      fileIndex > 7 ||
      rank < 1 ||
      rank > 8
    ) {
      return;
    }

    const square = files[fileIndex] + rank;

    position.push({
      piece:
        color === "white"
          ? pieceLetters[type]
          : pieceLetters[type].toLowerCase(),

      square: square
    });
  });

  return position;
}


function positionToFEN(position) {
  const board = {};

  position.forEach((item) => {
    board[item.square] = item.piece;
  });

  const ranks = [];

  for (let rank = 8; rank >= 1; rank--) {
    let fenRank = "";
    let emptySquares = 0;

    for (let fileIndex = 0; fileIndex < 8; fileIndex++) {
      const file = String.fromCharCode(97 + fileIndex);
      const square = file + rank;

      if (board[square]) {
        if (emptySquares > 0) {
          fenRank += emptySquares;
          emptySquares = 0;
        }

        fenRank += board[square];
      } else {
        emptySquares++;
      }
    }

    if (emptySquares > 0) {
      fenRank += emptySquares;
    }

    ranks.push(fenRank);
  }

  return ranks.join("/");
}


function getCastlingRights(position) {
  const map = {};

  position.forEach((item) => {
    map[item.square] = item.piece;
  });

  let rights = "";

  if (map["e1"] === "K") {
    if (map["h1"] === "R") rights += "K";
    if (map["a1"] === "R") rights += "Q";
  }

  if (map["e8"] === "k") {
    if (map["h8"] === "r") rights += "k";
    if (map["a8"] === "r") rights += "q";
  }

  return rights || "-";
}


function uciToReadable(uciMove, position) {
  if (!uciMove || uciMove.length < 4) {
    return uciMove;
  }

  const from = uciMove.substring(0, 2);
  const to = uciMove.substring(2, 4);
  const promotion = uciMove.length > 4 ? uciMove.substring(4, 5).toUpperCase() : null;

  const map = {};
  position.forEach((item) => {
    map[item.square] = item.piece;
  });

  const movingPiece = map[from];

  if (!movingPiece) {
    return uciMove + " (" + from + " → " + to + ")";
  }

  const pieceType = movingPiece.toUpperCase();
  const isCapture = !!map[to];

  if (pieceType === "K") {
    if (from === "e1" && to === "g1") return "O-O";
    if (from === "e1" && to === "c1") return "O-O-O";
    if (from === "e8" && to === "g8") return "O-O";
    if (from === "e8" && to === "c8") return "O-O-O";
  }

  let notation = "";

  if (pieceType === "P") {
    notation = isCapture ? from[0] + "x" + to : to;

    if (promotion) {
      notation += "=" + promotion;
    }
  } else {
    notation = pieceType + (isCapture ? "x" : "") + to;
  }

  return notation + " (" + from + " → " + to + ")";
}


let plyCount = 0;
let lastKnownSideToMoveIsWhite = true;


function buildFullFEN(boardFEN, position, sideToMoveIsWhite) {
  const sideToMove = sideToMoveIsWhite ? "w" : "b";
  const castling = getCastlingRights(position);
  const enPassant = "-";
  const halfmoveClock = "0";
  const fullmoveNumber = Math.floor(plyCount / 2) + 1;

  return `${boardFEN} ${sideToMove} ${castling} ${enPassant} ${halfmoveClock} ${fullmoveNumber}`;
}


function isGamePage() {
  return document.querySelector(".round__app__board .cg-wrap") !== null;
}


function isGameFinished() {
  const status = document.querySelector(".game__meta .status");

  if (!status) {
    return false;
  }

  const text = status.textContent.toLowerCase();

  return (
    text.includes("resigned") ||
    text.includes("victorious") ||
    text.includes("draw") ||
    text.includes("aborted") ||
    text.includes("timeout") ||
    text.includes("checkmate")
  );
}


let lastPosition = "";
let analysisInFlight = false;
let queuedRequest = null;
let pendingCheckTimeout = null;
let requestCounter = 0;
let latestRequestId = 0;


function updateTurnHighlighting() {
  const yourMoveDisplay = cmcById("coach-your-move");
  const opponentMoveDisplay = cmcById("coach-opponent-move");

  const playerColor = getPlayerColor();
  const sideToMoveIsWhite = getSideToMoveIsWhite();

  if (sideToMoveIsWhite === null) {
    return;
  }

  const isCurrentlyPlayersTurn =
    (playerColor === "white" && sideToMoveIsWhite) ||
    (playerColor === "black" && !sideToMoveIsWhite);

  if (yourMoveDisplay) {
    yourMoveDisplay.style.opacity = isCurrentlyPlayersTurn ? "1" : "0.4";
  }

  if (opponentMoveDisplay) {
    opponentMoveDisplay.style.opacity = isCurrentlyPlayersTurn ? "0.4" : "1";
  }
}


function requestBestMove(fen, wasWhiteToMove, position, moveNumber) {
  const requestId = ++requestCounter;
  latestRequestId = requestId;

  const playerColor = getPlayerColor();
  const isPlayersTurn =
    (playerColor === "white" && wasWhiteToMove) ||
    (playerColor === "black" && !wasWhiteToMove);

  if (isPlayersTurn) {
    setYourMoveText("Your move: thinking...");
  } else {
    setOpponentMoveText("Opponent's move: thinking...");
  }

  if (analysisInFlight) {
    queuedRequest = { fen: fen, wasWhiteToMove: wasWhiteToMove, position: position, requestId: requestId, moveNumber: moveNumber };
    return;
  }

  analysisInFlight = true;
  runAnalysis(fen, wasWhiteToMove, position, requestId, moveNumber);
}


function runAnalysis(fen, wasWhiteToMove, position, requestId, moveNumber) {
  chrome.runtime.sendMessage(
    { target: "offscreen", payload: { type: "ANALYZE", fen: fen } },
    function (response) {
      analysisInFlight = false;

      if (requestId === latestRequestId) {
        const playerColor = getPlayerColor();
        const isPlayersTurn =
          (playerColor === "white" && wasWhiteToMove) ||
          (playerColor === "black" && !wasWhiteToMove);

        const bestMoveRaw =
          response && response.bestMove ? response.bestMove : null;

        let readableMove;

        if (bestMoveRaw === "(none)") {
          readableMove = "No legal moves (checkmate/stalemate)";
        } else if (bestMoveRaw) {
          readableMove = uciToReadable(bestMoveRaw, position);
        } else {
          readableMove = null;
        }

        const label = readableMove ? readableMove : "no suggestion";
        const moveTag = "(move " + moveNumber + ")";

        if (isPlayersTurn) {
          setYourMoveText("Your move " + moveTag + ": " + label);
        } else {
          setOpponentMoveText("Opponent's move " + moveTag + ": " + label);
        }

        updateTurnHighlighting();

        console.log("Chess Move Coach: best move =", readableMove);
      } else {
        console.log("Chess Move Coach: discarding superseded analysis result");
      }

      if (queuedRequest) {
        const next = queuedRequest;
        queuedRequest = null;
        analysisInFlight = true;
        runAnalysis(next.fen, next.wasWhiteToMove, next.position, next.requestId, next.moveNumber);
      }
    }
  );
}


// ---------- live opening book: reacts to the real game ----------

function cmcBookClear() {
  const box = cmcById("cmc-book");
  if (box && box.innerHTML) box.innerHTML = "";
}

function cmcBookMoves(sans, upTo) {
  let out = "";
  for (let i = 0; i < upTo; i++) {
    out += (i % 2 === 0 ? (i / 2 + 1) + "." : (i === 0 ? "1..." : "")) + sans[i] + " ";
  }
  return out.trim();
}

function cmcLiveBook(boardFEN, sideToMoveIsWhite) {
  const box = cmcById("cmc-book");
  if (!box) return;

  const mine = getPlayerColor() === "black" ? "b" : "w";
  const myTurn = sideToMoveIsWhite === (mine === "w");
  const sideName = mine === "w" ? "White" : "Black";

  if (!myTurn) {
    box.innerHTML = '<div class="book"><div class="bq">📖 You are ' + sideName + " · waiting for the opponent…</div></div>";
    return;
  }

  const groups = {};
  const order = [];
  let after = "";

  CMC_OPENINGS.forEach(function (o, i) {
    if (o.side !== mine) return;
    for (let k = 0; k < o.sans.length; k++) {
      if (o.steps[k].f === boardFEN && (k % 2 === 0) === (mine === "w")) {
        if (!groups[o.sans[k]]) { groups[o.sans[k]] = []; order.push(o.sans[k]); }
        groups[o.sans[k]].push({ i: i, o: o });
        if (!after) after = cmcBookMoves(o.sans, k);
        break;
      }
    }
  });

  const atStart = boardFEN === "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR";
  let html = '<div class="book"><div class="bt">📖 You are ' + sideName + (after ? " · after " + cmcEsc(after) : atStart ? " · your first move" : " · out of book") + "</div>";

  if (!order.length) {
    html += '<div class="bq">Out of my book here — use the coach moves above.</div></div>';
    box.innerHTML = html;
    return;
  }

  order.forEach(function (mv) {
    html += '<div class="bm">' + cmcEsc(mv) + "</div>";
    groups[mv].slice(0, 4).forEach(function (g) {
      html += '<button type="button" class="bo' + (g.o.kind === "gambit" ? " g" : "") + '" data-act="live-open" data-i="' + g.i + '">' +
        (g.o.kind === "gambit" ? "♟ " : "") + cmcEsc(g.o.name) + "</button>";
    });
  });

  html += '<div class="bq" style="margin-top:6px">Tap one to watch it as a reel.</div></div>';
  box.innerHTML = html;
}

function updateBoard() {
  const status = cmcById("coach-status");
  const fenDisplay = cmcById("coach-fen");

  if (!status || !fenDisplay) {
    return;
  }

  if (!isGamePage()) {
    status.textContent = "Waiting for a game...";
    fenDisplay.textContent = "";
    cmcBookClear();
    return;
  }

  if (isGameFinished()) {
    status.textContent = "Game finished";
    fenDisplay.textContent = "";
    cmcBookClear();
    return;
  }

  const position = getBoardPosition();

  if (position.length === 0) {
    status.textContent = "Reading game...";
    fenDisplay.textContent = "";
    return;
  }

  const currentPosition = JSON.stringify(position);

  if (currentPosition !== lastPosition) {
    status.textContent = `${position.length} pieces detected (settling...)`;

    if (pendingCheckTimeout) {
      clearTimeout(pendingCheckTimeout);
    }

    pendingCheckTimeout = setTimeout(function () {
      confirmAndAnalyze(currentPosition);
    }, 250);
  } else {
    updateTurnHighlighting();
  }
}


function confirmAndAnalyze(snapshotAtScheduleTime) {
  const position = getBoardPosition();

  if (position.length === 0) {
    return;
  }

  const currentPosition = JSON.stringify(position);

  if (currentPosition !== snapshotAtScheduleTime) {
    return;
  }

  if (currentPosition === lastPosition) {
    return;
  }

  lastPosition = currentPosition;
  plyCount++;

  let sideToMoveIsWhite = getSideToMoveIsWhite();

  if (sideToMoveIsWhite === null) {
    sideToMoveIsWhite = !lastKnownSideToMoveIsWhite;
  }

  lastKnownSideToMoveIsWhite = sideToMoveIsWhite;

  const boardFEN = positionToFEN(position);
  const fullFEN = buildFullFEN(boardFEN, position, sideToMoveIsWhite);
  const moveNumber = Math.floor(plyCount / 2) + 1;

  const status = cmcById("coach-status");
  const fenDisplay = cmcById("coach-fen");

  if (status) {
    status.textContent = `${position.length} pieces detected`;
  }

  if (fenDisplay) {
    fenDisplay.textContent = `FEN: ${fullFEN}`;
  }

  updateTurnHighlighting();

  cmcLiveBook(boardFEN, sideToMoveIsWhite);

  console.log("Position changed:", position);
  console.log("Full FEN:", fullFEN);

  requestBestMove(fullFEN, sideToMoveIsWhite, position, moveNumber);
}


updateBoard();

setInterval(updateBoard, 1000);

cmcInit();
