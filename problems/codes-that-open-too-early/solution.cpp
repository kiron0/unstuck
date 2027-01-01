#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> codes(n);
    for (string &code : codes) cin >> code;
    sort(codes.begin(), codes.end());

    int early = 0;
    string open = "-";
    for (const string &code : codes) {
        if (code.compare(0, open.size(), open) == 0) {
            early++;
        } else {
            open = code;
        }
    }
    cout << early << '\n';
}
