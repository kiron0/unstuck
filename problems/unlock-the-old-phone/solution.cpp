#include <iostream>
#include <string>
using namespace std;

int a, b;
string dots;
bool used[9];

int count_patterns(int last, int length) {
    int patterns = length >= a;
    if (length == b) return patterns;
    for (int next = 0; next < 9; next++) {
        if (used[next] || dots[next] == '#') continue;
        if (last >= 0 && (last / 3 + next / 3) % 2 == 0 && (last % 3 + next % 3) % 2 == 0) {
            int middle = (last + next) / 2;
            if (dots[middle] == '.' && !used[middle]) continue;
        }
        used[next] = true;
        patterns += count_patterns(next, length + 1);
        used[next] = false;
    }
    return patterns;
}

int main() {
    cin >> a >> b;
    for (int i = 0; i < 3; i++) {
        string row;
        cin >> row;
        dots += row;
    }
    cout << count_patterns(-1, 0) << "\n";
}
