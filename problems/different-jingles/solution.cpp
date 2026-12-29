#include <bits/stdc++.h>
using namespace std;

struct State {
    array<int, 26> next{};
    int length = 0, link = 0;
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string melody;
    int k;
    cin >> melody >> k;
    vector<State> states(1);
    states[0].link = -1;
    int last = 0;
    for (char letter : melody) {
        int note = letter - 'a', state = states.size(), at = last;
        states.push_back({});
        states[state].length = states[last].length + 1;
        for (; at >= 0 && !states[at].next[note]; at = states[at].link) states[at].next[note] = state;
        if (at >= 0) {
            int found = states[at].next[note];
            if (states[found].length > states[at].length + 1) {
                int copy = states.size();
                State old = states[found];
                states.push_back(old);
                states[copy].length = states[at].length + 1;
                states[found].link = copy;
                for (; at >= 0 && states[at].next[note] == found; at = states[at].link) states[at].next[note] = copy;
                found = copy;
            }
            states[state].link = found;
        }
        last = state;
    }

    long long jingles = 0;
    for (size_t i = 1; i < states.size(); i++) {
        jingles += max(0, states[i].length - max(states[states[i].link].length, k - 1));
    }
    cout << jingles << '\n';
}
