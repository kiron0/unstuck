#include <algorithm>
#include <deque>
#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string beads;
    int q;
    cin >> beads >> q;
    deque<char> row(beads.begin(), beads.end());
    bool turned = false;
    while (q--) {
        string verb, side;
        cin >> verb;
        if (verb == "turn") {
            turned = !turned;
            continue;
        }
        cin >> side;
        const bool at_front = (side == "left") != turned;
        if (verb == "add") {
            char letter;
            cin >> letter;
            if (at_front) row.push_front(letter);
            else row.push_back(letter);
        } else if (!row.empty()) {
            if (at_front) row.pop_front();
            else row.pop_back();
        }
    }
    if (turned) reverse(row.begin(), row.end());
    cout << (row.empty() ? string("empty") : string(row.begin(), row.end())) << "\n";
}
