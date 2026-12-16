// ===========================================================
// Chess Move Coach
//  - small launcher button (panel stays closed until you click it)
//  - lives in a Shadow DOM, so Lichess's own styles can't break it
//  - tabs: Coach (best moves) | Opening (recommendation) | Score (match counter)
// ===========================================================

const CMC_OPENINGS = [{"side":"w","name":"London System","idea":"Solid and easy to learn: the same setup against almost anything. Bishop out to f4, pawns on d4/e3/c3, knight to e5.","sans":["d4","d5","Bf4","Nf6","e3","e6","Nf3","Bd6","Bg3","O-O","Nbd2","c5","c3","Nc6","Bd3","b6","Ne5","Bb7","O-O","Qc7"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR","m":"d7d5"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR","m":"c1f4"},{"f":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR","m":"g8f6"},{"f":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR","m":"e2e3"},{"f":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR","m":"e7e6"},{"f":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/4PN2/PPP2PPP/RN1QKB1R","m":"g1f3"},{"f":"rnbqk2r/ppp2ppp/3bpn2/3p4/3P1B2/4PN2/PPP2PPP/RN1QKB1R","m":"f8d6"},{"f":"rnbqk2r/ppp2ppp/3bpn2/3p4/3P4/4PNB1/PPP2PPP/RN1QKB1R","m":"f4g3"},{"f":"rnbq1rk1/ppp2ppp/3bpn2/3p4/3P4/4PNB1/PPP2PPP/RN1QKB1R","m":"e8g8"},{"f":"rnbq1rk1/ppp2ppp/3bpn2/3p4/3P4/4PNB1/PPPN1PPP/R2QKB1R","m":"b1d2"},{"f":"rnbq1rk1/pp3ppp/3bpn2/2pp4/3P4/4PNB1/PPPN1PPP/R2QKB1R","m":"c7c5"},{"f":"rnbq1rk1/pp3ppp/3bpn2/2pp4/3P4/2P1PNB1/PP1N1PPP/R2QKB1R","m":"c2c3"},{"f":"r1bq1rk1/pp3ppp/2nbpn2/2pp4/3P4/2P1PNB1/PP1N1PPP/R2QKB1R","m":"b8c6"},{"f":"r1bq1rk1/pp3ppp/2nbpn2/2pp4/3P4/2PBPNB1/PP1N1PPP/R2QK2R","m":"f1d3"},{"f":"r1bq1rk1/p4ppp/1pnbpn2/2pp4/3P4/2PBPNB1/PP1N1PPP/R2QK2R","m":"b7b6"},{"f":"r1bq1rk1/p4ppp/1pnbpn2/2ppN3/3P4/2PBP1B1/PP1N1PPP/R2QK2R","m":"f3e5"},{"f":"r2q1rk1/pb3ppp/1pnbpn2/2ppN3/3P4/2PBP1B1/PP1N1PPP/R2QK2R","m":"c8b7"},{"f":"r2q1rk1/pb3ppp/1pnbpn2/2ppN3/3P4/2PBP1B1/PP1N1PPP/R2Q1RK1","m":"e1g1"},{"f":"r4rk1/pbq2ppp/1pnbpn2/2ppN3/3P4/2PBP1B1/PP1N1PPP/R2Q1RK1","m":"d8c7"}]},{"side":"w","name":"Spanish (Ruy Lopez)","idea":"The classic. Pressure on e5 via the Bb5 pin, slow build-up with c3 and d4. Rich middlegames.","sans":["e4","e5","Nf3","Nc6","Bb5","a6","Ba4","Nf6","O-O","Be7","Re1","b5","Bb3","d6","c3","O-O","h3","Nb8","d4","Nbd7"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR","m":"e7e5"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"g1f3"},{"f":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"b8c6"},{"f":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R","m":"f1b5"},{"f":"r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R","m":"a7a6"},{"f":"r1bqkbnr/1ppp1ppp/p1n5/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R","m":"b5a4"},{"f":"r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R","m":"g8f6"},{"f":"r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQ1RK1","m":"e1g1"},{"f":"r1bqk2r/1pppbppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQ1RK1","m":"f8e7"},{"f":"r1bqk2r/1pppbppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQR1K1","m":"f1e1"},{"f":"r1bqk2r/2ppbppp/p1n2n2/1p2p3/B3P3/5N2/PPPP1PPP/RNBQR1K1","m":"b7b5"},{"f":"r1bqk2r/2ppbppp/p1n2n2/1p2p3/4P3/1B3N2/PPPP1PPP/RNBQR1K1","m":"a4b3"},{"f":"r1bqk2r/2p1bppp/p1np1n2/1p2p3/4P3/1B3N2/PPPP1PPP/RNBQR1K1","m":"d7d6"},{"f":"r1bqk2r/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1","m":"c2c3"},{"f":"r1bq1rk1/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1","m":"e8g8"},{"f":"r1bq1rk1/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N1P/PP1P1PP1/RNBQR1K1","m":"h2h3"},{"f":"rnbq1rk1/2p1bppp/p2p1n2/1p2p3/4P3/1BP2N1P/PP1P1PP1/RNBQR1K1","m":"c6b8"},{"f":"rnbq1rk1/2p1bppp/p2p1n2/1p2p3/3PP3/1BP2N1P/PP3PP1/RNBQR1K1","m":"d2d4"},{"f":"r1bq1rk1/2pnbppp/p2p1n2/1p2p3/3PP3/1BP2N1P/PP3PP1/RNBQR1K1","m":"b8d7"}]},{"side":"w","name":"Italian Game (Giuoco Pianissimo)","idea":"Quiet and flexible. Build the centre with c3 and d3, then expand with d4 at the right moment.","sans":["e4","e5","Nf3","Nc6","Bc4","Bc5","c3","Nf6","d3","d6","O-O","O-O","Re1","a6","Bb3","Ba7","h3","h6","Nbd2","Re8"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR","m":"e7e5"},{"f":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"g1f3"},{"f":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"b8c6"},{"f":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R","m":"f1c4"},{"f":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R","m":"f8c5"},{"f":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R","m":"c2c3"},{"f":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R","m":"g8f6"},{"f":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R","m":"d2d3"},{"f":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R","m":"d7d6"},{"f":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1","m":"e1g1"},{"f":"r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1","m":"e8g8"},{"f":"r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQR1K1","m":"f1e1"},{"f":"r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQR1K1","m":"a7a6"},{"f":"r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP3PPP/RNBQR1K1","m":"c4b3"},{"f":"r1bq1rk1/bpp2ppp/p1np1n2/4p3/4P3/1BPP1N2/PP3PPP/RNBQR1K1","m":"c5a7"},{"f":"r1bq1rk1/bpp2ppp/p1np1n2/4p3/4P3/1BPP1N1P/PP3PP1/RNBQR1K1","m":"h2h3"},{"f":"r1bq1rk1/bpp2pp1/p1np1n1p/4p3/4P3/1BPP1N1P/PP3PP1/RNBQR1K1","m":"h7h6"},{"f":"r1bq1rk1/bpp2pp1/p1np1n1p/4p3/4P3/1BPP1N1P/PP1N1PP1/R1BQR1K1","m":"b1d2"},{"f":"r1bqr1k1/bpp2pp1/p1np1n1p/4p3/4P3/1BPP1N1P/PP1N1PP1/R1BQR1K1","m":"f8e8"}]},{"side":"w","name":"Queen's Gambit Declined","idea":"Principled d4/c4 play. Fight for the centre and develop with Bg5 and e3. Very reliable.","sans":["d4","d5","c4","e6","Nc3","Nf6","Bg5","Be7","e3","O-O","Nf3","h6","Bh4","b6","cxd5","Nxd5","Bxe7","Qxe7","Nxd5","exd5"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR","m":"d7d5"},{"f":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR","m":"c2c4"},{"f":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR","m":"e7e6"},{"f":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR","m":"b1c3"},{"f":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR","m":"g8f6"},{"f":"rnbqkb1r/ppp2ppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR","m":"c1g5"},{"f":"rnbqk2r/ppp1bppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR","m":"f8e7"},{"f":"rnbqk2r/ppp1bppp/4pn2/3p2B1/2PP4/2N1P3/PP3PPP/R2QKBNR","m":"e2e3"},{"f":"rnbq1rk1/ppp1bppp/4pn2/3p2B1/2PP4/2N1P3/PP3PPP/R2QKBNR","m":"e8g8"},{"f":"rnbq1rk1/ppp1bppp/4pn2/3p2B1/2PP4/2N1PN2/PP3PPP/R2QKB1R","m":"g1f3"},{"f":"rnbq1rk1/ppp1bpp1/4pn1p/3p2B1/2PP4/2N1PN2/PP3PPP/R2QKB1R","m":"h7h6"},{"f":"rnbq1rk1/ppp1bpp1/4pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R","m":"g5h4"},{"f":"rnbq1rk1/p1p1bpp1/1p2pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R","m":"b7b6"},{"f":"rnbq1rk1/p1p1bpp1/1p2pn1p/3P4/3P3B/2N1PN2/PP3PPP/R2QKB1R","m":"c4d5"},{"f":"rnbq1rk1/p1p1bpp1/1p2p2p/3n4/3P3B/2N1PN2/PP3PPP/R2QKB1R","m":"f6d5"},{"f":"rnbq1rk1/p1p1Bpp1/1p2p2p/3n4/3P4/2N1PN2/PP3PPP/R2QKB1R","m":"h4e7"},{"f":"rnb2rk1/p1p1qpp1/1p2p2p/3n4/3P4/2N1PN2/PP3PPP/R2QKB1R","m":"d8e7"},{"f":"rnb2rk1/p1p1qpp1/1p2p2p/3N4/3P4/4PN2/PP3PPP/R2QKB1R","m":"c3d5"},{"f":"rnb2rk1/p1p1qpp1/1p5p/3p4/3P4/4PN2/PP3PPP/R2QKB1R","m":"e6d5"}]},{"side":"b","name":"French Defense (Classical)","idea":"Solid pawn chain. Black hits the centre with ...c5 and ...f6 and gets a sturdy position.","sans":["e4","e6","d4","d5","Nc3","Nf6","Bg5","Be7","e5","Nfd7","Bxe7","Qxe7","f4","O-O","Nf3","c5","Qd2","Nc6","O-O-O","a6"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e7e6"},{"f":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR","m":"d7d5"},{"f":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR","m":"b1c3"},{"f":"rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR","m":"g8f6"},{"f":"rnbqkb1r/ppp2ppp/4pn2/3p2B1/3PP3/2N5/PPP2PPP/R2QKBNR","m":"c1g5"},{"f":"rnbqk2r/ppp1bppp/4pn2/3p2B1/3PP3/2N5/PPP2PPP/R2QKBNR","m":"f8e7"},{"f":"rnbqk2r/ppp1bppp/4pn2/3pP1B1/3P4/2N5/PPP2PPP/R2QKBNR","m":"e4e5"},{"f":"rnbqk2r/pppnbppp/4p3/3pP1B1/3P4/2N5/PPP2PPP/R2QKBNR","m":"f6d7"},{"f":"rnbqk2r/pppnBppp/4p3/3pP3/3P4/2N5/PPP2PPP/R2QKBNR","m":"g5e7"},{"f":"rnb1k2r/pppnqppp/4p3/3pP3/3P4/2N5/PPP2PPP/R2QKBNR","m":"d8e7"},{"f":"rnb1k2r/pppnqppp/4p3/3pP3/3P1P2/2N5/PPP3PP/R2QKBNR","m":"f2f4"},{"f":"rnb2rk1/pppnqppp/4p3/3pP3/3P1P2/2N5/PPP3PP/R2QKBNR","m":"e8g8"},{"f":"rnb2rk1/pppnqppp/4p3/3pP3/3P1P2/2N2N2/PPP3PP/R2QKB1R","m":"g1f3"},{"f":"rnb2rk1/pp1nqppp/4p3/2ppP3/3P1P2/2N2N2/PPP3PP/R2QKB1R","m":"c7c5"},{"f":"rnb2rk1/pp1nqppp/4p3/2ppP3/3P1P2/2N2N2/PPPQ2PP/R3KB1R","m":"d1d2"},{"f":"r1b2rk1/pp1nqppp/2n1p3/2ppP3/3P1P2/2N2N2/PPPQ2PP/R3KB1R","m":"b8c6"},{"f":"r1b2rk1/pp1nqppp/2n1p3/2ppP3/3P1P2/2N2N2/PPPQ2PP/2KR1B1R","m":"e1c1"},{"f":"r1b2rk1/1p1nqppp/p1n1p3/2ppP3/3P1P2/2N2N2/PPPQ2PP/2KR1B1R","m":"a7a6"}]},{"side":"b","name":"Caro-Kann (Classical)","idea":"Very solid. The light-squared bishop gets out before ...e6, so there is no bad bishop.","sans":["e4","c6","d4","d5","Nc3","dxe4","Nxe4","Bf5","Ng3","Bg6","h4","h6","Nf3","Nd7","h5","Bh7","Bd3","Bxd3","Qxd3","e6"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"c7c6"},{"f":"rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR","m":"d7d5"},{"f":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR","m":"b1c3"},{"f":"rnbqkbnr/pp2pppp/2p5/8/3Pp3/2N5/PPP2PPP/R1BQKBNR","m":"d5e4"},{"f":"rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR","m":"c3e4"},{"f":"rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/R1BQKBNR","m":"c8f5"},{"f":"rn1qkbnr/pp2pppp/2p5/5b2/3P4/6N1/PPP2PPP/R1BQKBNR","m":"e4g3"},{"f":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/6N1/PPP2PPP/R1BQKBNR","m":"f5g6"},{"f":"rn1qkbnr/pp2pppp/2p3b1/8/3P3P/6N1/PPP2PP1/R1BQKBNR","m":"h2h4"},{"f":"rn1qkbnr/pp2ppp1/2p3bp/8/3P3P/6N1/PPP2PP1/R1BQKBNR","m":"h7h6"},{"f":"rn1qkbnr/pp2ppp1/2p3bp/8/3P3P/5NN1/PPP2PP1/R1BQKB1R","m":"g1f3"},{"f":"r2qkbnr/pp1nppp1/2p3bp/8/3P3P/5NN1/PPP2PP1/R1BQKB1R","m":"b8d7"},{"f":"r2qkbnr/pp1nppp1/2p3bp/7P/3P4/5NN1/PPP2PP1/R1BQKB1R","m":"h4h5"},{"f":"r2qkbnr/pp1npppb/2p4p/7P/3P4/5NN1/PPP2PP1/R1BQKB1R","m":"g6h7"},{"f":"r2qkbnr/pp1npppb/2p4p/7P/3P4/3B1NN1/PPP2PP1/R1BQK2R","m":"f1d3"},{"f":"r2qkbnr/pp1nppp1/2p4p/7P/3P4/3b1NN1/PPP2PP1/R1BQK2R","m":"h7d3"},{"f":"r2qkbnr/pp1nppp1/2p4p/7P/3P4/3Q1NN1/PPP2PP1/R1B1K2R","m":"d1d3"},{"f":"r2qkbnr/pp1n1pp1/2p1p2p/7P/3P4/3Q1NN1/PPP2PP1/R1B1K2R","m":"e7e6"}]},{"side":"b","name":"King's Indian Defense","idea":"Hypermodern and sharp. Let White build a big centre, then hit it with ...e5 and attack on the kingside.","sans":["d4","Nf6","c4","g6","Nc3","Bg7","e4","d6","Nf3","O-O","Be2","e5","O-O","Nc6","d5","Ne7","Ne1","Nd7","Be3","f5"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"d2d4"},{"f":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR","m":"g8f6"},{"f":"rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR","m":"c2c4"},{"f":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR","m":"g7g6"},{"f":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR","m":"b1c3"},{"f":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR","m":"f8g7"},{"f":"rnbqk2r/ppppppbp/5np1/8/2PPP3/2N5/PP3PPP/R1BQKBNR","m":"e2e4"},{"f":"rnbqk2r/ppp1ppbp/3p1np1/8/2PPP3/2N5/PP3PPP/R1BQKBNR","m":"d7d6"},{"f":"rnbqk2r/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP3PPP/R1BQKB1R","m":"g1f3"},{"f":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP3PPP/R1BQKB1R","m":"e8g8"},{"f":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP2BPPP/R1BQK2R","m":"f1e2"},{"f":"rnbq1rk1/ppp2pbp/3p1np1/4p3/2PPP3/2N2N2/PP2BPPP/R1BQK2R","m":"e7e5"},{"f":"rnbq1rk1/ppp2pbp/3p1np1/4p3/2PPP3/2N2N2/PP2BPPP/R1BQ1RK1","m":"e1g1"},{"f":"r1bq1rk1/ppp2pbp/2np1np1/4p3/2PPP3/2N2N2/PP2BPPP/R1BQ1RK1","m":"b8c6"},{"f":"r1bq1rk1/ppp2pbp/2np1np1/3Pp3/2P1P3/2N2N2/PP2BPPP/R1BQ1RK1","m":"d4d5"},{"f":"r1bq1rk1/ppp1npbp/3p1np1/3Pp3/2P1P3/2N2N2/PP2BPPP/R1BQ1RK1","m":"c6e7"},{"f":"r1bq1rk1/ppp1npbp/3p1np1/3Pp3/2P1P3/2N5/PP2BPPP/R1BQNRK1","m":"f3e1"},{"f":"r1bq1rk1/pppnnpbp/3p2p1/3Pp3/2P1P3/2N5/PP2BPPP/R1BQNRK1","m":"f6d7"},{"f":"r1bq1rk1/pppnnpbp/3p2p1/3Pp3/2P1P3/2N1B3/PP2BPPP/R2QNRK1","m":"c1e3"},{"f":"r1bq1rk1/pppnn1bp/3p2p1/3Ppp2/2P1P3/2N1B3/PP2BPPP/R2QNRK1","m":"f7f5"}]},{"side":"b","name":"Sicilian Najdorf","idea":"The fighting choice. Unbalanced positions where Black plays for a win with ...a6 and ...b5.","sans":["e4","c5","Nf3","d6","d4","cxd4","Nxd4","Nf6","Nc3","a6","Be3","e5","Nb3","Be6","f3","Be7","Qd2","O-O","O-O-O","Nbd7"],"steps":[{"f":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR","m":""},{"f":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR","m":"e2e4"},{"f":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR","m":"c7c5"},{"f":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"g1f3"},{"f":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R","m":"d7d6"},{"f":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R","m":"d2d4"},{"f":"rnbqkbnr/pp2pppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R","m":"c5d4"},{"f":"rnbqkbnr/pp2pppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R","m":"f3d4"},{"f":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R","m":"g8f6"},{"f":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R","m":"b1c3"},{"f":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R","m":"a7a6"},{"f":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R","m":"c1e3"},{"f":"rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N1B3/PPP2PPP/R2QKB1R","m":"e7e5"},{"f":"rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R","m":"d4b3"},{"f":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R","m":"c8e6"},{"f":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1BP2/PPP3PP/R2QKB1R","m":"f2f3"},{"f":"rn1qk2r/1p2bppp/p2pbn2/4p3/4P3/1NN1BP2/PPP3PP/R2QKB1R","m":"f8e7"},{"f":"rn1qk2r/1p2bppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/R3KB1R","m":"d1d2"},{"f":"rn1q1rk1/1p2bppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/R3KB1R","m":"e8g8"},{"f":"rn1q1rk1/1p2bppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/2KR1B1R","m":"e1c1"},{"f":"r2q1rk1/1p1nbppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/2KR1B1R","m":"b8d7"}]}];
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
let opIdx = null;
let opPly = 0;

function opList() {
  return CMC_OPENINGS.filter(function (o) {
    return o.side === opSide;
  });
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

  const list = opList();

  if (opIdx === null || opIdx >= list.length) {
    opIdx = Math.floor(Date.now() / 86400000) % list.length;
  }

  const o = list[opIdx];
  opPly = Math.min(12, o.sans.length); // start at move 6

  box.innerHTML =
    '<div class="row"><span class="sub">Recommended for you as</span>' +
    '<div class="seg">' +
    '<button type="button" data-act="op-white" class="' + (opSide === "w" ? "on" : "") + '">White</button>' +
    '<button type="button" data-act="op-black" class="' + (opSide === "b" ? "on" : "") + '">Black</button></div></div>' +
    '<div class="opname">' + cmcEsc(o.name) + "</div>" +
    '<div id="cmc-opboard"></div>' +
    '<div class="ctrl">' +
    '<button type="button" class="nav" data-act="op-first" title="Start position">⏮</button>' +
    '<button type="button" class="nav" data-act="op-prev" title="Back one move">◀</button>' +
    '<input type="range" id="cmc-opslider" min="0" max="' + o.sans.length + '" value="' + opPly + '">' +
    '<button type="button" class="nav" data-act="op-next" title="Forward one move">▶</button>' +
    '<button type="button" class="nav" data-act="op-last" title="Last move">⏭</button></div>' +
    '<div id="cmc-opmoves"' + (opMovesOpen ? "" : ' class="hidden"') + "></div>" +
    '<div class="botrow"><button class="btn small" type="button" id="cmc-movesbtn" data-act="op-moves">' + (opMovesOpen ? "▴ Moves" : "▾ Moves") + "</button>" +
    '<button class="btn primary" type="button" data-act="op-other">🎲 Another opening</button></div>';

  cmcById("cmc-opslider").addEventListener("input", function (e) {
    opPly = Number(e.target.value);
    drawOpening();
  });

  drawOpening();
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

  m.log.forEach(function (r) {
    if (r === 1) { s1++; playing = 1; }
    else if (r === 2) { s2++; playing = 2; }
    else { draws++; }
  });

  const target = Math.ceil(m.bestOf / 2);
  const winner = s1 >= target ? 1 : s2 >= target ? 2 : 0;

  return { s1: s1, s2: s2, draws: draws, playing: playing, target: target, winner: winner };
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
      '<button class="btn primary wide" type="button" data-act="sc-start">Start match</button>';
    return;
  }

  const st = matchStats(match);
  const playingName = st.playing === 1 ? match.p1 : match.p2;
  const done = !!st.winner;

  let html =
    '<div class="sub bestof">Best of ' + match.bestOf + " · first to " + st.target + "</div>" +
    '<div class="score">' +
    '<div class="pl a' + (st.playing === 1 && !done ? " playing" : "") + '">' +
    '<div class="sym">' + cmcEsc(match.i1) + '</div><div class="nm">' + cmcEsc(match.p1) + '</div>' +
    '<div class="pt">' + st.s1 + '</div><div class="tag">' + (st.playing === 1 && !done ? "▶ PLAYING" : "") + "</div></div>" +
    '<div class="pl b' + (st.playing === 2 && !done ? " playing" : "") + '">' +
    '<div class="sym">' + cmcEsc(match.i2) + '</div><div class="nm">' + cmcEsc(match.p2) + '</div>' +
    '<div class="pt">' + st.s2 + '</div><div class="tag">' + (st.playing === 2 && !done ? "▶ PLAYING" : "") + "</div></div>" +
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

    cmcSave("names", { p1: p1, p2: p2, bestOf: bestOf, i1: icons.i1, i2: icons.i2 });
    match = { p1: p1, p2: p2, i1: icons.i1, i2: icons.i2, bestOf: bestOf, log: [] };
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
    setupDraft = { p1: match.p1, p2: match.p2, bestOf: match.bestOf, i1: match.i1, i2: match.i2 };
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

  if (act === "op-white" || act === "op-black") {
    const wanted = act === "op-white" ? "w" : "b";
    if (opSide !== wanted) {
      opSide = wanted;
      opIdx = null;
      renderOpeningTab();
    }
    return;
  }

  const list = opList();
  const o = list[opIdx];

  if (!o) {
    return;
  }

  if (act === "op-moves") {
    opMovesOpen = !opMovesOpen;
    cmcSave("movesOpen", opMovesOpen);
    cmcById("cmc-opmoves").classList.toggle("hidden", !opMovesOpen);
    el.textContent = opMovesOpen ? "▴ Moves" : "▾ Moves";
  } else if (act === "op-other") {
    opIdx = (opIdx + 1) % list.length;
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


function updateBoard() {
  const status = cmcById("coach-status");
  const fenDisplay = cmcById("coach-fen");

  if (!status || !fenDisplay) {
    return;
  }

  if (!isGamePage()) {
    status.textContent = "Waiting for a game...";
    fenDisplay.textContent = "";
    return;
  }

  if (isGameFinished()) {
    status.textContent = "Game finished";
    fenDisplay.textContent = "";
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

  console.log("Position changed:", position);
  console.log("Full FEN:", fullFEN);

  requestBestMove(fullFEN, sideToMoveIsWhite, position, moveNumber);
}


updateBoard();

setInterval(updateBoard, 1000);

cmcInit();
